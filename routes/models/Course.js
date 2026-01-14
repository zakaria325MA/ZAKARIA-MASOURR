const mongoose = require('mongoose');

const LessonSchema = new mongoose.Schema({
    title: { type: String, required: true },
    slug: { type: String, required: true },
    content: { type: String, required: true },
    estimatedTime: { type: String, default: "15 min" }, // e.g., '30 min', '1 hour'
    videoUrl: String,
    
    // Practice & Quiz
    practiceConfig: {
        starterCode: {
            html: { type: String, default: '' },
            css: { type: String, default: '' }
        },
        solutionCode: {
            html: String,
            css: String
        },
        objectives: [String]
    },
    
    quiz: [{
        question: String,
        options: [String],
        correctAnswer: Number, // Index of option
        type: { type: String, enum: ['theory', 'practical'], default: 'theory' }
    }]
});

const ModuleSchema = new mongoose.Schema({
    title: { type: String, required: true },
    lessons: [LessonSchema]
});

const CourseSchema = new mongoose.Schema({
    title: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true },
    description: String,
    icon: String,
    level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Beginner' },
    modules: [ModuleSchema],
    
    // Final Exam Config
    examConfig: {
        totalQuestions: { type: Number, default: 20 },
        passingScore: { type: Number, default: 10 },
        theoryQuestions: [{
            question: String,
            options: [String],
            correctAnswer: Number
        }],
        practicalProject: {
            title: String,
            description: String,
            starterCode: {
                html: String,
                css: String
            }
        }
    }
});

module.exports = mongoose.model('Course', CourseSchema);
