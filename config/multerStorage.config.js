import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "./cloudinary.config.js";


const storage = new CloudinaryStorage({
     cloudinary: cloudinary,
     params: {
          folder: "EventSphere",
          allowedFormats: ["png", "jpg", "jpeg", "webp", "pdf"],
          transformation: [{ width: 200, height: 200, crop: "limit" }]
     }
});


const parser = multer({ storage })


export default parser;