const express = require('express');
const router = express.Router();
const User = require('../models/User');

// GET Login Page
router.get('/login', (req, res) => {
    res.render('login', { title: 'Dkhl l Compte Dialk', error: null });
});

// GET Register Page
router.get('/register', (req, res) => {
    res.render('register', { title: 'Sjel f Antigravity Academy', error: null });
});

// GET Onboarding
router.get('/onboarding', async (req, res) => {
    if (!req.session.userId) return res.redirect('/auth/login');
    res.render('onboarding', { title: 'Marhba Bik!' });
});

// POST Register
router.post('/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;
        // Basic validation
        if (!username || !email || !password) {
            return res.render('register', { title: 'Sjel f Antigravity Academy', error: '3fer! 3mmer kolchi.' });
        }
        
        // Check if user exists
        const existingUser = await User.findOne({ $or: [{ email }, { username }] });
        if (existingUser) {
            return res.render('register', { title: 'Sjel f Antigravity Academy', error: 'Hada déjà kayn a khouya.' });
        }

        const newUser = new User({ username, email, password });
        await newUser.save();
        
        req.session.userId = newUser._id;
        res.redirect('/auth/onboarding');
    } catch (err) {
        console.error(err);
        res.render('register', { title: 'Sjel f Antigravity Academy', error: 'Chi haja machi hya hadik.' });
    }
});

// POST Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        
        if (!user || !(await user.comparePassword(password))) {
            return res.render('login', { title: 'Dkhl l Compte Dialk', error: 'Email ola mot de passe ghalet.' });
        }

        req.session.userId = user._id;
        
        // If onboarding not completed, redirect there
        if (!user.onboarding.completed) {
            return res.redirect('/auth/onboarding');
        }
        
        res.redirect('/dashboard');
    } catch (err) {
        console.error(err);
        res.render('login', { title: 'Dkhl l Compte Dialk', error: 'Erreur f serveur.' });
    }
});

// POST Onboarding
router.post('/onboarding', async (req, res) => {
    try {
        if (!req.session.userId) return res.redirect('/auth/login');
        const { level, frequency } = req.body;
        
        await User.findByIdAndUpdate(req.session.userId, {
            'onboarding.level': level,
            'onboarding.studyFrequency': frequency,
            'onboarding.completed': true
        });
        
        res.redirect('/dashboard');
    } catch (err) {
        console.error(err);
        res.redirect('/auth/onboarding');
    }
});

// GET Logout
router.get('/logout', (req, res) => {
    req.session.destroy(() => {
        res.redirect('/');
    });
});

module.exports = router;
