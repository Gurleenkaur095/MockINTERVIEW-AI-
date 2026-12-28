import User from "../models/user.model.js";
// import isAuth from "../middlewares/isAuth.js";

export const getCurrentUser = async (req, res) => {
    try {
        const userId = req.userId; // Get the user ID from the request object
        // if user's id not found :-
        if (!userId) {
            return res.status(400).json({ message: "User ID does not found in request" });
        } 
        // finding user in mongodb
        const user = await User.findById(userId); // Find the user by ID in the database
         // Check whether user exists in database
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }
        return res.status(200).json(user); // Return the user data as JSON response
    }catch (error) {
        console.error("Error in getcurrentUser controller:", error);
        res.status(500).json({ message: `Error retrieving current user: ${error}` });
    }   

};