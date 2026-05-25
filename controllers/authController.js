const User = require('../models/User');
const jwt = require('jsonwebtoken');

const maxAge = 30 * 24 * 60 * 60; // 30 days
const createToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: maxAge
    });
};

const registerPost = async (req, res) => {
    const { name, email, mobile, password, role, specialization } = req.body;
    try {
        const passwordRegex = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[^a-zA-Z0-9]).{8,}$/;
        if (!passwordRegex.test(password)) {
            return res.status(400).json({ error: 'Password must be at least 8 characters long, and include at least one letter, one number, and one special character.' });
        }

        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ error: 'User already exists' });
        }
        const user = await User.create({ name, email, mobile, password, role, specialization: role === 'doctor' ? specialization : '' });
        const token = createToken(user._id);
        res.cookie('jwt', token, { httpOnly: true, maxAge: maxAge * 1000 });
        res.status(201).json({ user: user._id, role: user.role });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}

const loginPost = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (user) {
            const auth = await user.matchPassword(password);
            if (auth) {
                const token = createToken(user._id);
                res.cookie('jwt', token, { httpOnly: true, maxAge: maxAge * 1000 });
                res.status(200).json({ user: user._id, role: user.role });
            } else {
                throw Error('incorrect password');
            }
        } else {
            throw Error('incorrect email');
        }
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}

const logoutGet = (req, res) => {
    res.cookie('jwt', '', { maxAge: 1 });
    res.redirect('/');
}

const resetPasswordPost = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ error: 'No account found with that email' });
        }
        
        user.password = password; // Trigger the pre-save hook to hash string again
        await user.save();

        res.status(200).json({ message: 'Password reset successful' });
    } catch (err) {
        res.status(400).json({ error: 'Error resetting password' });
    }
}
const sendOtpPost = async (req, res) => {
    const { mobile } = req.body;
    if (!mobile) return res.status(400).json({ error: 'Mobile number is required' });
    // Simulate SMS sending by returning a success message
    res.status(200).json({ message: 'OTP sent successfully. For demo purposes use OTP: 123456', mockOtp: '123456' });
}

module.exports = { registerPost, sendOtpPost, loginPost, logoutGet, resetPasswordPost };
