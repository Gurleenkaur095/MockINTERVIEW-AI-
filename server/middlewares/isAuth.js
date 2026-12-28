// this file will find the current user by jwt token which was made of used id and jwt secret key

import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();    

const isAuth = (req, res, next) => {
    try{
        let {token} = req.cookies;
        if(!token){
            return res.status(401).json({message: "Unauthorized: User doesn't have a token"});
        }
        const verifyToken = jwt.verify(token, process.env.JWT_SECRET); // token will be verifies from jwt secret token
        if(!verifyToken){
            return res.status(401).json({message: "Unauthorized: User doesn't have a valid token"});
        }
        req.userId = verifyToken.userId; // user id will be stored in req.userId
        next(); // call the next middleware or route handler

    }catch(error){
        console.error("Error in isAuth middleware:", error);
        res.status(500).json({ message: `Authentication Error(isAuth) : ${error}` });
    }
} 

export default isAuth;