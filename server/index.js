import express from "express"; // creates server for us
import connectDB from "./config/connectdb.js"; // connects to the database
import dotenv from "dotenv"; // loads environment variables from .env file
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

dotenv.config({ path: join(dirname(fileURLToPath(import.meta.url)), ".env") });

const app = express(); // creates an instance of express

const PORT = process.env.PORT || 6000; // sets the port for the server to listen on

app.get("/", (req, res) => {
    return res.json({message : "Server Started !"}); // sends a response to the client
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`); // logs a message to the console when the server is running
    connectDB(); // calls the connectDB function to connect to the database
})