import userModel from "../models/user.model.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const register = async (req, res) => {
    const { FirstName, LastName, Email, Password } = req.body

    try {
        if (!FirstName || !LastName || !Email || !Password) {
            return res.status(500).json({ message: "All fields are required", status: false });
        }

        const isUserAlreadyExists = await userModel.findOne({
            Email
        })

        if (isUserAlreadyExists) {
            return res.status(400).json({
                success: false,
                message: "User already exists with this email address.",
                errors: [
                    {
                        path: "email",
                        msg: "User already exists with this email address."
                    }
                ]
            })
        }

        const hashedPassword = await bcrypt.hash(Password, 12)

        const user = await userModel.create({
            Email,
            FirstName,
            LastName,
            Password: hashedPassword
        })

        const token = jwt.sign({
            userId: user._id
        }, process.env.JWT_SECRET, { expiresIn: "1d" })

        return res.status(201).json({
            success: true,
            message: "User registered successfully.",
            token,
            user: {
                id: user._id,
                FirstName: user.FirstName,
                LastName: user.LastName,
                Email: user.Email
            }
        })
    } catch (error) {
        console.error("Error in register controller:", error)
        return res.status(500).json({
            success: false,
            message: "Unable to register user."
        })
    }
}

const login = async (req, res) => {
    const { Email, Password } = req.body

    if (!Email || !Password) {
        return res.status(400).json({
            success: false,
            message: "Email and password are required."
        })
    }

    try {
        const user = await userModel.findOne({ Email })
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            })
        }

        const isPasswordMatched = await bcrypt.compare(
            Password,
            user.Password
        );

        if (!isPasswordMatched) {
            return res.status(401).json({ message: "Invalid email or password", success: false });
        }

        const token = jwt.sign({ 
            userId: user._id 
        },
            process.env.JWT_SECRET, { expiresIn: "1d" })

        return res.status(200).json({
            success: true,
            message: "Login successful.",
            token,
            user: {
                id: user._id,
                FirstName: user.FirstName,
                LastName: user.LastName,
                Email: user.Email
            }
        })
    } catch (error) {
        console.error("Error in login controller:", error)
        return res.status(500).json({
            success: false,
            message: "Unable to log in."
        })
    }
}

export { register, login }