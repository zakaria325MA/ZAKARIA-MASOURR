const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true, trim: true },
    firstName: { type: String, trim: true },
    lastName: { type: String, trim: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    password: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
    
    // Onboarding info
    onboarding: {
        level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Beginner' },
        studyFrequency: { type: String, enum: ['Daily', 'Weekend'], default: 'Daily' },
        completed: { type: Boolean, default: false }
    },

    // Progress Tracking
    completedLessons: [{ type: mongoose.Schema.Types.ObjectId }],
    
    // Exam Results & Diplomas
    examResults: [{
        course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
        score: Number, // /20
        passed: Boolean,
        date: { type: Date, default: Date.now },
        certificateId: String // OFPPT style ID
    }],
    
    isAdmin: { type: Boolean, default: false }
});

// Hash password before saving
UserSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    this.password = await bcrypt.hash(this.password, 10);
    next();
});

// Method to check password
UserSchema.methods.comparePassword = async function(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);
