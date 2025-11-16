import { z } from "zod";



// ZOD SCHEMA FOR REGISTRATION
const registrationSchema = z.object({

     name: z.string().min(3, "Name must be at least 3 characters long").max(50, "Name must be less than 50 characters"),
     email: z.email("Invalid email address"),
     password: z.string().min(8, "Password must be at least 8 characters long").max(12, "Password must be less than 12 characters"),
     role: z.enum(["admin", "exhibitor", "attendee"], "Invalid role"),

});



// ZOD SCHEMA FOR LOGIN
const loginSchema = z.object({

     email: z.email("Invalid email address"),
     password: z.string().min(8, "Password must be at least 8 characters long").max(12, "Password must be less than 12 characters"),

});



export { registrationSchema, loginSchema };