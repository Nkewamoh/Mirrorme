import User from "../models/user.model.js";
import Notification from "../models/notification.model.js";
import bcrypt from "bcryptjs"
import {v2 as cloudinary} from 'cloudinary'


export const getUserProfile = async (req, res ) => {
    try{
        const {username} = req.params;
        const user = await User.findOne({username}).select("-password");
        if(!user) return res.status(404).json({error: "user not found"});

        res.status(200).json(user);

    } catch(error){
        console.log(`error from server ${error}`);
        res.status(500).json({message: "internal server error"})
    }
}

export const followUnfollowUser = async (req, res) => {
    try{
        const {id} = req.params;
        const userToModify = await User.findById(id);
        const currentUser = await User.findById(req.user._id);

        if(!userToModify || !currentUser) return res.status(404).json({error: "user not found"});

        if(id == req.user._id) return res.status(400).json({error: "cannot follow or unfollow your self"});

        const isFollow = await currentUser.following.includes(id);
     

        if(isFollow) {
            // unfollow user

           await User.findByIdAndUpdate(id, { $pull: { followers: req.user._id } });
			await User.findByIdAndUpdate(req.user._id, { $pull: { following: id } });

            res.status(200).json({message: "user unfollowed succesffully"});
        } else {
            //follow user
            await User.findByIdAndUpdate(id, { $push: { followers: req.user._id } });
			await User.findByIdAndUpdate(req.user._id, { $push: { following: id } });
			// Send notification to the user
			const newNotification = new Notification({
				type: "follow",
				from: req.user._id,
				to: userToModify._id,
			});

			await newNotification.save();

			res.status(200).json({ message: "User followed successfully" });

        }

    } catch(error){
        console.log(`error from server ${error}`);
        res.status(500).json({message: "internal server error"})
    }
}

export const getSuggestedUsers = async (req, res) => {

	try {
        const userId = req.user._id;
        const usersFollowedByMe = await User.findById(userId).select("following");

        const users = await User.aggregate([
            {
                $match: {_id: {$ne : userId}}
            },
            {
                $sample: {size : 15}
            }
        ]);

        const filteredUsers = users.filter( user => !usersFollowedByMe.following.includes(user._id));

        const suggestedUsers = filteredUsers.slice(0,8);
        	  suggestedUsers.forEach((user) => (user.password = null));

         res.status(201).json(suggestedUsers);

	} catch (error) {
		console.log("Error in suggested users: ", error.message);
		res.status(500).json({ error: error.message });
	}
}

export const updateUser = async (req, res) => {
    const { fullName, email, username, currentPassword, newPassword, bio, link } = req.body;
	let { profileImg, coverImg } = req.body;

    try {
        const userId = req.user._id;
        let user = await User.findById(userId);
         
        if(!user) return res.status(404).json({message: "user not found"});

       /*  if((!newPassword || !currentPassword)) return res.status(400).json({ error: "Please provide both current password and new password" }); */

    if (currentPassword || newPassword) {
  if (!currentPassword || !newPassword) {
    return res.status(400).json({
      error: "Please provide both current password and new password",
    });
  }

  const isMatch = await bcrypt.compare(currentPassword, user.password);

  if (!isMatch) {
    return res.status(400).json({ error: "Current password is incorrect" });
  }

  if (newPassword.length < 6) {
    return res.status(400).json({
      error: "Password must be at least 6 characters long",
    });
  }

  const salt = await bcrypt.genSalt(10);
  user.password = await bcrypt.hash(newPassword, salt);
}

// Put the profileImg and coverImg upload blocks here, outside the password check.
          if(profileImg) {
           if (user.profileImg) {
				await cloudinary.uploader.destroy(user.coverImg.split("/").pop().split(".")[0]);
			}
            const uploadedRespons = await cloudinary.uploader.upload(profileImg);
            profileImg =  uploadedRespons.secure_url; 

        }

        if(coverImg) {
            if (user.coverImg) {
				await cloudinary.uploader.destroy(user.coverImg.split("/").pop().split(".")[0]);
			}

            const uploadedRespons = await cloudinary.uploader.upload(coverImg);
            coverImg =  uploadedRespons.secure_url; 

        }

        user.fullName = fullName || user.fullName;
		user.email = email || user.email;
		user.username = username || user.username;
		user.bio = bio || user.bio;
		user.link = link || user.link;
		user.profileImg = profileImg || user.profileImg;
		user.coverImg = coverImg || user.coverImg;

		user = await user.save();

		// password should be null in response
		user.password = null;

		return res.status(200).json(user);

    } catch (error) {
		console.log("Error in updateUser: ", error.message);
		res.status(500).json({ error: error.message });
	}

}