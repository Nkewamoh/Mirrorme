import express from 'express'
import dotenv from "dotenv"
import path from 'path'
import connectDB from './db/connectMongoDB.js'
import authRoutes from './routes/auth.route.js'
import postRoutes from './routes/post.route.js'
import userRoutes from './routes/user.route.js'
import notificationRoutes from './routes/notification.route.js'
import cookieParser from 'cookie-parser'
import {v2 as cloudinary} from 'cloudinary'



 /* import cookieParser from 'cookie-parser'  */

dotenv.config();
const port = process.env.PORT || 5000;
const __dirname = path.resolve();
cloudinary.config({
	cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
	api_key: process.env.CLOUDINARY_API_KEY,
	api_secret: process.env.CLOUDINARY_API_SECRET,
});




const app = express();

app.use(cookieParser()); 

app.use(express.json({ limit: "5mb" })); // to parse req.body
app.use(express.urlencoded({ extended: true })); // to parse form data(urlencoded)




// backend/server.js
//testing
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/users", userRoutes);
app.use("/api/notifications", notificationRoutes);




if (process.env.NODE_ENV === "production") {
  const frontendDistPath = path.join(__dirname, "frontend", "dist");

  app.use(express.static(frontendDistPath));

  app.get("/{*splat}", (req, res) => {
    res.sendFile(path.join(frontendDistPath, "index.html"));
  });
}



app.listen(port, () => {
    console.log(`server is running on port ${port}`);
    connectDB();
})