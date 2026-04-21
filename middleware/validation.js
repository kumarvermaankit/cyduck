const { body, validationResult } = require('express-validator');

const validateSignUp = [
    body('email').isEmail().withMessage('Invalid email format'),
    body('username').trim().isLength({ min: 3 }).withMessage('Username must be at least 3 characters'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ status: 'Validation failed', errors: errors.array() });
        }
        next();
    }
];

const validateSignIn = [
    body('email').isEmail().withMessage('Invalid email format'),
    body('password').notEmpty().withMessage('Password is required'),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ status: 'Validation failed', errors: errors.array() });
        }
        next();
    }
];

module.exports = { validateSignUp, validateSignIn };