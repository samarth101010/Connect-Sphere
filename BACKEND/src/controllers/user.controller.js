import httpStatus from "http-status";
import { User } from "../models/user.model.js";
import bcrypt, { hash } from "bcrypt"

import crypto from "crypto"
import { Meeting } from "../models/meeting.model.js";
const login = async (req, res) => {
    const { username, password } = req.body;

    // Validation
    if (!username || !password) {
        return res.status(400).json({ message: "Username and password are required" })
    }

    if (username.length < 3) {
        return res.status(400).json({ message: "Username must be at least 3 characters" })
    }

    try {
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(httpStatus.NOT_FOUND).json({ message: "Invalid username or password" })
        }

        let isPasswordCorrect = await bcrypt.compare(password, user.password)

        if (isPasswordCorrect) {
            let token = crypto.randomBytes(32).toString("hex");

            user.token = token;
            user.lastLogin = new Date();
            await user.save();
            
            return res.status(httpStatus.OK).json({ 
                token: token,
                user: {
                    name: user.name,
                    username: user.username
                }
            })
        } else {
            return res.status(httpStatus.UNAUTHORIZED).json({ message: "Invalid username or password" })
        }

    } catch (e) {
        console.error("Login error:", e);
        return res.status(500).json({ message: "An error occurred during login. Please try again." })
    }
}


const register = async (req, res) => {
    const { name, username, password } = req.body;

    // Validation
    if (!name || !username || !password) {
        return res.status(400).json({ message: "All fields are required" });
    }

    if (name.trim().length < 2) {
        return res.status(400).json({ message: "Name must be at least 2 characters" });
    }

    if (username.length < 3) {
        return res.status(400).json({ message: "Username must be at least 3 characters" });
    }

    if (password.length < 6) {
        return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    // Check for alphanumeric username
    const usernameRegex = /^[a-zA-Z0-9_]+$/;
    if (!usernameRegex.test(username)) {
        return res.status(400).json({ message: "Username can only contain letters, numbers, and underscores" });
    }

    try {
        const existingUser = await User.findOne({ username });
        if (existingUser) {
            return res.status(httpStatus.CONFLICT).json({ message: "Username already taken. Please choose another." });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const newUser = new User({
            name: name.trim(),
            username: username.toLowerCase(),
            password: hashedPassword,
            createdAt: new Date()
        });

        await newUser.save();

        res.status(httpStatus.CREATED).json({ 
            message: "Account created successfully! Please sign in to continue." 
        })

    } catch (e) {
        console.error("Registration error:", e);
        res.status(500).json({ message: "An error occurred during registration. Please try again." })
    }

}


const getUserHistory = async (req, res) => {
    const { token } = req.query;

    try {
        const user = await User.findOne({ token: token });
        const meetings = await Meeting.find({ user_id: user.username })
        res.json(meetings)
    } catch (e) {
        res.json({ message: `Something went wrong ${e}` })
    }
}

const addToHistory = async (req, res) => {
    const { token, meeting_code } = req.body;

    try {
        const user = await User.findOne({ token: token });

        const newMeeting = new Meeting({
            user_id: user.username,
            meetingCode: meeting_code
        })

        await newMeeting.save();

        res.status(httpStatus.CREATED).json({ message: "Added code to history" })
    } catch (e) {
        res.json({ message: `Something went wrong ${e}` })
    }
}


export { login, register, getUserHistory, addToHistory }