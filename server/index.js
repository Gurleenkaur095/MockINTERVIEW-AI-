import express from "express"; // creates server for us
import connectDB from "./config/connectdb.js"; // connects to the database
import dotenv from "dotenv"; // loads environment variables from .env file
import cors from "cors"; // middleware to enable CORS
import cookieParser from "cookie-parser"; // middleware to parse cookies from incoming requests
import authRouter from "./routes/auth.route.js"; // imports the auth router
import userRouter from "./routes/user.route.js";

dotenv.config();

const app = express(); // creates an instance of express

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true, // allows cookies to be sent with requests
}))
app.use(express.json()); // middleware to parse incoming JSON requests
app.use(cookieParser()); // middleware to parse cookies from incoming requests

app.use("/api/auth", authRouter); // mounts the authRouter on the /api/auth path
app.use("/api/user", userRouter); // mounts userRouter on the /api/user

const PORT = Number(process.env.PORT || 8000);
if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) {
    throw new Error(`Invalid PORT value: ${process.env.PORT}`);
}

const startServer = async () => {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

startServer().catch((error) => {
    console.error("Failed to start server:", error);
    process.exit(1);
});