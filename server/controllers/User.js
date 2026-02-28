import User from '../models/User.js' 
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
  try{
    const {name, email, password} = req.body;
    const hashPass = await bcrypt.hash(password, 10);
    const user = new User({
      name, email, password: hashPass
    });
    await user.save();
    res.status(201).json({message: "Register Successful"})
  }
  catch(error){
    res.status(500).json({message: error});
  }
}

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({
        message: "User not found",
      });

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch)
      return res.status(400).json({
        message: "Invalid Cridential",
      });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "24h",
    });

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    })
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
}