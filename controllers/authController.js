const catchAsync = require("../utils/catchAsync");
const User = require("../models/userModel");
const AppError = require("../utils/appError");
const JWT = require("jsonwebtoken");

const signToken = (id) => {
  return JWT.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
};

const createSendToken = (user, statusCode, res) => {
  const token = signToken(user._id);
user.password=undefined;
  res.status(statusCode).json({
    status: "success",
    token,
    data: {
      user,
    },
  });
};

exports.signup = catchAsync(async (req, res, next) => {
  const newUser = await User.create(req.body);
  res.status(201).json({
    status: "success",
    data: {
      user: newUser,
    },
  });
  createSendToken(newUser, 201, res);
});

exports.login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;

  //1)check email and password exist
  if (!email || !password) {
    return next(new AppError("Please provide Email and password", 400));
  }

  //2) check user &&password exist
  const user = await User.findOne({ email }).select("+password");

  if (!user || !(await user.correctPassword(password, user.password))) {
    return next(new AppError("Your Email or password is incorrect", 401));
  }
  createSendToken(user, 200, res);
});

exports.protect=catchAsync(async(req,res,next)=>{
  //1) get the token
  let token;
  if(req.headers.authorization && req.headers.authorization.startsWith("Bearer")
  ){
    token =req.headers.authorization.split(" ")[1];
  }
  //2)verify token 

  if(!token) {
    return next(new AppError("You are not logged in! Please log in to get access",401));
  }
  
  let decoded=JWT.verify(token,process.env.JWT_SECRET)
//3)Checkk user exist
  const currentUser=await User.findById(decoded.id);
if(!currentUser){
  return next(new AppError("The user belong to the token dosent exist",401));
}

//4)Attach user to rerquest
  req.user=currentUser;
  next();
})