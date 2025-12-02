import User from '../model/usermodel.mjs'
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// Fetching data from database
let index = async (req, res) => {
    try {
        const users = await User.find();
        if (users.length > 0) {
            res.status(200).json({ message: "Users found", users: users });
        } else {
            res.status(404).json({ message: "No User found" });
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message })
    }
}

let Signup = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        let checkUser = await User.findOne({ email: email });
        if (checkUser) {
            res.status(200).json({ message: "user already exist from this email, Please login...!" })
        } else {
            // hash password
            const hashPassword = bcrypt.hashSync(password, 10);
            console.log(hashPassword)

            let newUser = new User({
                username,
                email,
                password: hashPassword,
            })

            let adduser = await newUser.save();
            if (adduser) {
                res.status(200).json({ message: "Registration is successfully completed.", user: adduser });
            } else {
                res.status(500).json({ message: "Failed to register user" })
            }
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message })
    }
}

let login = async (req, res) => {
    try {
        const { email, password } = req.body;
        let checkUser = await User.findOne({ email: email });
        if (checkUser) {
            const checkPassword = bcrypt.compareSync(password, checkUser.password)
            console.log(checkPassword)
            console.log(checkUser)

            if (checkPassword) {
                const token = await jwt.sign({ checkUser }, process.env.JWT_SECRET, { expiresIn: '1h' })
                console.log(token)
                res.status(200).json({ message: "Login Success...!", user: checkUser, token: token });
            } else {
                res.status(401).json({ message: "Invalid Credentinals" })
            }

        }
    }
    catch (error) {
        console.log(error)
        res.status(500).json({ message: "User Not found" })
    }
}

const auth = async (req, res,next )=>{
    try{
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('bearer')){
            return res.status(401).json({msg :'Authorization token'});
        }
        const token =authHeader.split(' ')[1];
        const decoded =jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded
        next();
    }
    catch(error){
        console.error(error)[
            res.status(401).json({msg:'invilad or expire token'})
        ]
    }
}

const userController = {
    index,
    login,
    Signup,
    auth 
}

export default userController;