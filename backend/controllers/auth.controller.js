import { generateTokenAndCookie } from "../lib/utils/generateToken.js";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";

export const signup = async (req,res) => {
    try{

        const {username, fullName, email, password} = req.body ;

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)){
            res.status(400).json({error: `invalid email`});
        }

        const existingEmail = await User.findOne({email});
        if (existingEmail) return res.status(400).json({error: `email occupied`});

        const existingUser =await User.findOne({username});
        if(existingUser) return res.status(400).json({error: "user name already taken"});

        if(password.length < 6) return res.status(400).json({error: `password must be ateast 6 character`});
         
        //hashing password syntax
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({
            username,
            email,
            fullName,
            password: hashedPassword
        });

        if(newUser){
            generateTokenAndCookie(newUser._id, res);
            await newUser.save();

            res.status(201).json({
				_id: newUser._id,
				fullName: newUser.fullName,
				username: newUser.username,
				email: newUser.email,
				followers: newUser.followers,
				following: newUser.following,
				profileImg: newUser.profileImg,
				coverImg: newUser.coverImg,
			});
        }
         


    } catch(error) {
        console.log(error.message);
        res.status(500).json({message: `internal server error: ${error.message}`});
    }
}


export const login = async (req, res) => {
    
    try{
        const  {username, password} = req.body ?? {};
        const user = await User.findOne({username});
        if(!user) return res.status(400).json({error: `invalid username or password`});
        const ispasswordCorrect = await bcrypt.compare(password, user?.password);
        if(!ispasswordCorrect) return res.status(400).json({error: `invalid username or password`});
        generateTokenAndCookie(user._id, res);
        res.status(200).json({
            _id: user._id,
            fullName: user.fullName,
            username: user.username,
            email: user.email,
            followers: user.followers,
            following: user.following,
            profileImg: user.profileImg,
            coverImg: user.coverImg,
        });


    } catch(error){
        console.log(error.message);
        res.status(500).json({message: `internal server error: ${error.message}`});
    }
    
    
}

export const logout = async (req, res) => {
    try{
        res.cookie("jwt", "", { maxAge: 0,});
        res.status(200).json({message: "logout successful"});

    } catch(error){
        console.log(error.message);
        res.status(500).json({message: `internal server error: ${error.message}`});
    }
}

export const getMe = async (req, res) => {
    try{
        const user = await User.findById(req.user._id).select("-password");
        res.status(200).json(user);

    }  catch(error){
        console.log(error.message);
        res.status(500).json({message: `internal server error: ${error.message}`});
    }

}

