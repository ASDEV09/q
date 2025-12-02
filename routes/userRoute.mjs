
import userController from '../contoller/userController.mjs';
import express from 'express';


const userRouter = express.Router();

//fetch all products
userRouter
.get('/', userController.index)
.post('/signup', userController.Signup)
.post('/login', userController.login)

export default userRouter;
