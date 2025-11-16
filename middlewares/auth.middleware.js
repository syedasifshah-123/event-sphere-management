import User from "../models/user.model.js";
import { verifyToken } from "../utils/token.js";



const authMiddleware = async (req, res, next) => {
     try {

          const token = req.cookies.token;


          if (!token) {
               return res.status(401).json({
                    success: false,
                    message: "Unauthorized! Login required."
               });
          }


          const decoded = verifyToken(token);
          const user = await User.findById(decoded.id).select("-password");

          
          if (!user) {
               return res.status(404).json({
                    success: false,
                    message: "User not found!"
               });
          }


          req.user = user;
          next();

     } catch (err) {
          next(err);
     }
}


export default authMiddleware;