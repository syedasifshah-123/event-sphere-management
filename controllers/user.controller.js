import User from "../models/user.model.js";



// GET USERS CONTROLLER
const getUsersController = async (req, res) => {
     try {
          
          const users = await User.find().select("name role").lean();

          res.status(200).json({
               success: true,
               users,
          });

     } catch (err) {
          next(err);
     }
}





// UPDATE USER CONTROLLER
const updateUserController = async (req, res, next) => {
     try {
          

          const { name, role } = req.body;
          const { id: userId } = req.params;


          const user = await User.findById(userId);

          
          if (!user) {
               return res.status(404).json({
                    success: false,
                    message: "User not found",
               });
          }


          await User.findByIdAndUpdate(
               userId,
               { name, role },
               { new: true }
          );


          res.status(200).json({
               success: true,
               message: "User updated successfully",
          });


     } catch (err) {
          next(err);
     }
}




// GET USER DETAIL CONTROLLER
const getUserDetailController = async (req, res, next) => {
     try {

          const { id: userId } = req.params;
          const user = await User.findById(userId).select("name role isAccountVerified").lean();


          if (!user) {
               return res.status(404).json({
                    success: false,
                    message: "User not found",
               });
          }


          res.status(200).json({
               success: true,
               user,
          });


     } catch (err) {
          next(err);
     }
}




// DELETE USER CONTRLLER
const userDeleteController = async (req, res, next) => {
     try {

          const { id: userId } = req.params;
          const user = await User.findById(userId);

          if (!user) {
               return res.status(404).json({
                    success: false,
                    message: "User not found",
               });
          }


          await User.findByIdAndDelete(userId);


          res.status(200).json({
               success: true,
               message: "User deleted successfully",
          });

     } catch (err) {
          next(err);
     } 
}




export {
     getUsersController,
     updateUserController,
     getUserDetailController,
     userDeleteController
};