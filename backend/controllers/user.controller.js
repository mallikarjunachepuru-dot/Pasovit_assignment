import bcrypt from 'bcrypt'
import User from "../modals/user.model.js";
import { generateToken } from '../lib/utils.js';


export const signup = async (req, res) => {
  const { fullName, email, password } = req.body;
  try {
    if (!password || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be atleast 6 characters" });
    }
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }
    const user=await User.findOne({email})
    if (user){
        return res.status(400).json({message:"Email already exists"})
    }
    const salt=await bcrypt.genSalt(10)
    const hashedPassword=await bcrypt.hash(password,salt)

    const newUser=new User({
        fullName,
        email:email,
        password:hashedPassword

    })
     if (newUser){
        const savedUser=await newUser.save()
        generateToken(savedUser._id,res)
        res.status(201).json({
          _id:newUser._id,
          fullName:newUser.fullName,
          email:newUser.email
        })
     }else{
      res.status(400).json({message:"Invalid user data"})
     }

  } catch (error) {
    console.log("Error in signup Controller:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const login = async (req, res) => {
  const {email,password}=req.body 
  if (!email || !password){
    return res.status(400).json({message:"Email and password are required"})
  }
  try {

    const user=await User.findOne({email})
    if (!user){
      return res.status(400).json({message:"Invalid credientials"})
    }
    const isPasswordCorrect=await bcrypt.compare(password,user.password)
    if (!isPasswordCorrect){
      return res.status(400).json({message:"Invalid credientials"})
    }

    generateToken(user._id,res)
     res.status(200).json({
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
     
    });

  } catch (error) {
    console.log("Error in login Controller:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const logout = async (req, res) => {
  try {
    res.cookie("jwt","",{maxAge:0})
    res.status(200).json({message:"Logged out successfully"})

  } catch (error) {
    console.log("Error in logout Controller:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};
