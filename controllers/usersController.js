import User from "../models/userModel.js";
import generateToken from "../utils/generateToken.js";
import bcrypt from "bcrypt";

// @desc register user
// @route /api/users/register
// @access public
const registerUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }

        const userExist = await User.findOne({ email }).select("email");
        if (userExist) {
            return res.status(409).json({ success: false, message: "User already exists!" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({ username, email, password: hashedPassword });

        return res.status(201).json({
            success: true,
            message: "User created successfully",
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Server error: Failed to create user" });
    }
};

// @desc login user
// @route /api/users/login
// @access public
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }

        const user = await User.findOne({ email }).select("_id password");
        if (!user) {
            return res.status(401).json({ success: false, message: "Invalid email or password" });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ success: false, message: "Invalid email or password" });
        }

        // Create a token
        generateToken(res, user._id);

        res.status(200).json({
            success: true,
            message: "Login successful!"
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Server error: Failed to login" });
    }
};

// @desc get current user
// @route /api/users/current
// @access private
const currentUser = async (req, res) => {
    try {
        // Get user from req.user.userId set by the verifyToken middleware
        const user = await User.findById(req.user.userId).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Current user retrieved successfully",
            user: user
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: "Server error: Failed to get current user"
        });
    }
};

// @desc logout user
// @route /api/users/logout
// @access public
const logoutUser = (req, res) => {
    res.cookie('jwt', '', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'Strict',
        expires: new Date(0),
        path: '/'
    });

    res.status(200).json({
        success: true,
        message: "Logged-out successfully!"
    });
};

export { registerUser, loginUser, logoutUser, currentUser };
