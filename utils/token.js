import jwt from "jsonwebtoken";


const jwtSecret = process.env.JWT_SECRET;


// GENERATING TOKEN
const generateToken = (id, role) => {

     const token = jwt.sign(
          { id, role },
          jwtSecret,
          { expiresIn: "7d" }
     );

     return token;
}


// VERIFYING TOKEN
const verifyToken = (token) => {
     return jwt.verify(token, jwtSecret);
}


export { generateToken, verifyToken }