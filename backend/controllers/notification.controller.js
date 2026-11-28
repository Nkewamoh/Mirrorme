import notification from "../models/notification.model.js";

export const getNotifications  = async (req, res) => {
    try {
        const userId = req.user._id;
        const notifications = await notification.find({to: userId}).populate({
            path : "from",
            select: "username profileImg"
        });

        await notification.updateMany({_id: userId}, {read : true});
        res.status(200).json(notifications);

    } catch (error) {
		console.log("Error in getNotifications function", error.message);
		res.status(500).json({ error: "Internal Server Error" });
	}
}


export const deleteNotifications = async (req, res) => {
    try{
        const userId = req.user.id;

        await notification.deleteMany({to : userId});

        
        res.status(200).json({ message: "Notifications deleted successfully" });
    } catch (error) {
		console.log("Error in deleteNotifications function", error.message);
		res.status(500).json({ error: "Internal Server Error" });
	}
}