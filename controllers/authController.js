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

  const cookieOptions={
     expires:new Date(
    Date.now() + 
    process.env.JWT_COOKIE_EXPIRES_IN*24*60*60*1000),
    httpOnly:true,
    secure:false,
    sameSite:"lax"
  };

user.password=undefined;

res.cookie("jwt",token,cookieOptions);

  res.status(statusCode).json({
    status: "success",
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
    console.log("PROTECT MIDDLEWARE REACHED");

  //1) get the token
  let token;
  if(req.headers.authorization && req.headers.authorization.startsWith("Bearer")
  ){
    token =req.headers.authorization.split(" ")[1];
  }else if(req.cookies?.jwt){
    token=req.cookies.jwt;
  }
  //2)verify token 
console.log("2. Token:", !!token);

  if(!token) {
    return next(new AppError("You are not logged in! Please log in to get access",401));
  }
  
  console.log("Token received:", !!token);

  let decoded=JWT.verify(token,process.env.JWT_SECRET)

  console.log("Decoded JWT:", decoded);

//3)Checkk user exist
  const currentUser=await User.findById(decoded.id);
  console.log("Current user:", currentUser?._id);
if(!currentUser){
  return next(new AppError("The user belong to the token dosent exist",401));
}

//4)Attach user to rerquest
  req.user=currentUser;
  console.log("5. User attached:", req.user?._id);

  next();
})