const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const User = require('../models/User');

// Middleware to check auth
const requireAuth = async (req, res, next) => {
    if (!req.session.userId) {
        return res.redirect('/auth/login');
    }
    
    // Check onboarding status
    const user = await User.findById(req.session.userId);
    if (user && !user.onboarding.completed && req.path !== '/onboarding') {
        return res.redirect('/auth/onboarding');
    }
    
    next();
};

// Landing Page
router.get('/', (req, res) => {
    res.render('index', { title: 'Antigravity Academy - T3lem Code' });
});

// Dashboard
router.get('/dashboard', requireAuth, async (req, res) => {
    try {
        const user = await User.findById(req.session.userId).populate('completedLessons');
        const courses = await Course.find(); // For now show all, later filter by enrolled
        res.render('dashboard', { title: 'Lw7a Dialk', user, courses });
    } catch (err) {
        console.error(err);
        res.redirect('/');
    }
});

// Course View
router.get('/course/:slug', requireAuth, async (req, res) => {
    try {
        const user = await User.findById(req.session.userId);
        const course = await Course.findOne({ slug: req.params.slug });
        if (!course) return res.redirect('/dashboard');
        
        res.render('course', { title: course.title, course, user });
    } catch (err) {
        console.error(err);
        res.redirect('/dashboard');
    }
});

// GET Exam Page
router.get('/course/:slug/exam', requireAuth, async (req, res) => {
    try {
        const course = await Course.findOne({ slug: req.params.slug });
        if (!course) return res.redirect('/dashboard');
        
        // Check if user completed enough lessons
        const user = await User.findById(req.session.userId);
        
        // For testing, let them enter anyway, but ideally check progress
        res.render('exam', { title: 'Exam Final: ' + course.title, course, user });
    } catch (err) {
        console.error(err);
        res.redirect('/dashboard');
    }
});

// POST Exam Submit
router.post('/course/:slug/exam/submit', requireAuth, async (req, res) => {
    try {
        const course = await Course.findOne({ slug: req.params.slug });
        const user = await User.findById(req.session.userId);
        
        let theoryScore = 0;
        
        // Grade Theory
        course.examConfig.theoryQuestions.forEach((q, i) => {
            const userAnswer = req.body['theory_' + i];
            if (parseInt(userAnswer) === q.correctAnswer) {
                theoryScore++;
            }
        });
        
        // Normalize score to /20
        const finalScore = Math.round((theoryScore / course.examConfig.theoryQuestions.length) * 20);
        const passed = finalScore >= (course.examConfig.passingScore || 10);
        
        // Generate Certificate ID if passed
        let certificateId = null;
        if (passed) {
            certificateId = 'ANTIGRAV-' + Math.random().toString(36).substr(2, 9).toUpperCase();
        }
        
        user.examResults.push({
            course: course._id,
            score: finalScore,
            passed: passed,
            certificateId: certificateId
        });
        
        await user.save();
        
        res.render('exam-result', { 
            title: 'Natija dial Exam', 
            score: finalScore, 
            passed, 
            course,
            certificateId
        });
    } catch (err) {
        console.error(err);
        res.redirect('/dashboard');
    }
});

// Mark Lesson Complete (via Quiz)
router.post('/course/:courseId/lesson/:lessonId/complete', requireAuth, async (req, res) => {
    try {
        const user = await User.findById(req.session.userId);
        const { lessonId } = req.params;
        
        if (!user.completedLessons.includes(lessonId)) {
            user.completedLessons.push(lessonId);
            await user.save();
        }
        
        res.json({ success: true, message: 'Félicitations! Lesson t-kmlat.' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: "Problem f l'serveur." });
    }
});

// View Certificate
router.get('/certificate/:certificateId', requireAuth, async (req, res) => {
    try {
        const user = await User.findById(req.session.userId);
        const result = user.examResults.find(r => r.certificateId === req.params.certificateId);
        
        if (!result) {
            return res.status(404).send('Certificat malkahch.');
        }

        const course = await Course.findById(result.course);
        
        res.render('certificate', { 
            user, 
            result, 
            course,
            title: 'Certificat: ' + course.title
        });
    } catch (err) {
        console.error(err);
        res.redirect('/dashboard');
    }
});

// View Certificate List (Redirect to dashboard)
router.get('/certificate', requireAuth, (req, res) => {
    res.redirect('/dashboard');
});

// Temporary Preview Route (For User Review)
router.get('/preview/certificate', (req, res) => {
    const mockUser = { name: "ZAKARIA MANSOUR" };
    const mockResult = { score: 19 };
    const mockCourse = { title: "Front-End Development (Antigravity)" };
    
    res.render('certificate', { 
        user: mockUser, 
        result: mockResult, 
        course: mockCourse,
        title: 'Preview Diplom - Antigravity'
    });
});

module.exports = router;
