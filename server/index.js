import express from "express"; // creates server for us
import connectDB from "./config/connectdb.js"; // connects to the database
import dotenv from "dotenv"; // loads environment variables from .env file
import cors from "cors"; // middleware to enable CORS
import cookieParser from "cookie-parser"; // middleware to parse cookies from incoming requests

dotenv.config();

const app = express(); // creates an instance of express

app.use(cors({
    origin: "http://localhost:5137/", // allows requests from this origin
    credentials: true, // allows cookies to be sent with requests
}))
app.use(express.json()); // middleware to parse incoming JSON requests
app.use(cookieParser()); // middleware to parse cookies from incoming requests

app.use("/api/auth", authRouter); // mounts the authRouter on the /api/auth path

const PORT = process.env.PORT || 6000; // sets the port for the server to listen on

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`); // logs a message to the console when the server is running
    connectDB(); // calls the connectDB function to connect to the database
})