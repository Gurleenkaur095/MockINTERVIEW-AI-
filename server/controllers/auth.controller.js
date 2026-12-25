// frontend data -> create user -> token -> cookie
import User from "../models/user.model.js";
import genToken from "../config/token.js";

export const googleAuth = async (req, res) => {
  try {
    const { name, email} = req.body;
    let user = await User.findOne({ email });
    if(!user){
        user = await User.create({
            name, email
        });
    }
    let token = await genToken(user._id);
    res.cookie("token", token, {
        httpOnly : true,
        secure: false,
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000 // 1sec = 10000ms 
    })
    return res.status(200).json({message: "User logged in successfully", user, token});

  }catch (error) {
    console.error("Error in googleAuth controller:", error);
    res.status(500).json({ message: `Google Authentication Errros : ${error}` });
  }
};

export const logOut = async (req, res) => {
    try{
        await res.clearCookie("token");
        return res.status(200).json({message: "User logged out successfully"}); 
    }catch(error){
        console.error("Error in logOut controller:", error);
        res.status(500).json({ message: `Logout Error : ${error}` });
    }
};