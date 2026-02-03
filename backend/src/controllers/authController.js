import User from '../models/User.js';
import jwt from 'jsonwebtoken';

// Helper: send token in HTTP-only cookie
const sendToken = (user, res) => {
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
        expiresIn: '1d'
    });

    res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production', // only https in prod
        sameSite: 'strict',
        maxAge: 24 * 60 * 60 * 1000
    });

    res.json({ success: true, user: { id: user._id, email: user.email, username: user.username } });
};

// Signup
export const signup = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        const userExists = await User.findOne({ email });
        if (userExists) return res.status(400).json({ error: 'User already exists' });
        console.log("signup", req.body)
        const user = await User.create({ username, email, password });
        console.log("user", user)
        sendToken(user, res);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Login
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user || !(await user.matchPassword(password))) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        sendToken(user, res);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Logout
export const logout = (req, res) => {
    res.clearCookie('token');
    res.json({ success: true, message: 'Logged out' });
};
