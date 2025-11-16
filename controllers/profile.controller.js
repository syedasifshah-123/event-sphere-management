import User from "../models/user.model.js";


// GET PROFILE CONTROLLER
const getProfileController = async (req, res, next) => {
     try {

          const { _id } = req.user;
          const user = await User.findById(_id).select("_id name email role avatar isAccountVerified createdAt updatedAt");

          if (!user) {
               return res.status(400).json({
                    success: false,
                    message: "User not found!"
               });
          }

          return res.status(200).json({
               success: true,
               profile: user
          });

     } catch (err) {
          next(err);
     }
}





// UPDATE PROFILE CONTROLLER
const updateProfileController = async (req, res, next) => {
     try {

          const { name } = req.body;
          const { path: avatar } = req.file || {};
          const { _id } = req.user;


          if (!name) {
               return res.status(400).json({
                    success: false,
                    message: "All fields are reuquired!"
               });
          }


          const user = await User.findById(_id);


          if (!user) {
               return res.status(400).json({
                    success: false,
                    message: "User not found!"
               });
          }


          user.name = name;


          if (avatar) {
               user.avatar = avatar;
          }


          await user.save();

          return res.status(200).json({
               success: true,
               message: "Profile updated successful!"
          });

     } catch (err) {
          next(err);
     }
}



export { getProfileController, updateProfileController }