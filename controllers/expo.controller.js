import Expo from "../models/expo.model.js";



// GET EXPO CONTROLLER
const getExpoController = async (req, res, next) => {
     try {

          const expos = await Expo.find().sort({ createdAt: -1 });


          return res.status(200).json({
               success: true,
               expos
          });

     } catch (err) {
          next(err);
     }
}





// CREATE EXPO CONTROLLER
const createExpoController = async (req, res, next) => {
     try {

          const { title, description, venue, city, country, startDate, endDate, theme, status } = req.body;


          if (!title || !description || !venue || !city || !country || !startDate || !endDate || !theme || !status) {
               return res.status(400).json({
                    success: false,
                    message: "All fields are required."
               })
          }


          const newExpo = new Expo({
               title,
               description,
               venue,
               city,
               country,
               startDate,
               endDate,
               theme,
               status
          });


          await newExpo.save();


          return res.status(201).json({
               success: true,
               message: "Expo created successfully.",
          });

     } catch (err) {
          next(err);
     }
}





// EDIT EXPO CONTROLLER
const updateExpoController = async (req, res, next) => {
     try {


          const { id: expoId } = req.params;
          const bodyData = ["title", "description", "venue", "city", "country", "startDate", "endDate", "theme", "status"];


          const expo = await Expo.findById(expoId);


          if (!expo) {
               return res.status(400).json({
                    success: false,
                    message: "Expo not found."
               });
          }


          const updatedData = {}
          bodyData.forEach(field => {

               if (!req.body[field]) return;

               if (req.body[field]) {
                    updatedData[field] = req.body[field];
               }

          });


          await Expo.findByIdAndUpdate(
               expoId,
               { $set: updatedData },
               { new: true }
          );


          return res.status(200).json({
               success: true,
               message: "Expo updated successfully.",
          });

     } catch (err) {
          next(err);
     }
}




// PUBLISH EXPO CONTROLLER
const publishExpoController = async (req, res, next) => { 
     try {

          const { status } = req.body;
          const { id: expoId } = req.params;


          const expo = await Expo.findById(expoId);


          if (!expo) {
               return res.status(400).json({
                    success: false,
                    message: "Expo not found."
               });
          }


          expo.status = status || expo.status;
          await expo.save();


          return res.status(200).json({
               success: true,
               message: "Expo published successfully.",
          });

     } catch (err) {
          next(err);
     }
}





// ARCHIVE EXPO CONTROLLER
const archiveExpoController = async (req, res, next) => {
     try {

          const { status } = req.body;
          const { id: expoId } = req.params;


          const expo = await Expo.findById(expoId);


          if (!expo) {
               return res.status(400).json({
                    success: false,
                    message: "Expo not found."
               });
          }


          expo.status = status || expo.status;
          await expo.save();

          
          return res.status(200).json({
               success: true,
               message: "Expo archived successfully.",
          });

          
     } catch (err) {
          next(err);
     }
}




// DELETE EXPO CONTROLLER
const deleteExpoController = async (req, res, next) => {
     try {
          
          const { id: expoId } = req.params;

          const expo = await Expo.findById(expoId);

          if (!expo) {
               return res.status(400).json({
                    success: false,
                    message: "Expo not found."
               });
          }

          await Expo.findByIdAndDelete(expoId);

          return res.status(200).json({
               success: true,
               message: "Expo deleted successfully.",
          });

     } catch (err) {
          next(err);
     }
}




export { 
     getExpoController, 
     createExpoController, 
     updateExpoController, 
     publishExpoController, 
     archiveExpoController,
     deleteExpoController
};