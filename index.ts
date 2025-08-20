import express from "express";
import { config } from "dotenv";
import cors from "cors";
import commonRoute from './routes/commonRoute'
config();
const app = express();
const port = process.env.PORT || 3001;
import { readdirSync } from "fs";
app.use(
    cors({
        origin: [
            "http://localhost",
            "http://localhost:3000",
            "https://riltracciaandroid.netlify.app",
            "https://riltracciaandroid.vercel.app",
            "http://192.168.2.16:3000",
            "https://riltracciatest.onrender.com",
            "https://riltracciaandroid-test.vercel.app",
            "https://riltraccia-68vk.vercel.app"
           
            
        ],
    })
);
app.use(express.json());

app.use("/api", commonRoute)

app.get("/", (req, res) => {
    res.json({ hello: "Welcome Server!" });
});

app.listen(port, () => {
    console.log("listening at @ port",port);
});

export default app
