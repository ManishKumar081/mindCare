import {catchAsyncErrors} from "../middlewares/catchAsyncErrors.js";
import ErrorHandler from "../middlewares/errorMiddleware.js";
import {User} from "../models/userSchema.js"
import {generateToken} from "../utils/jwtToken.js"
import cloudinary from "cloudinary";

export const patientRegister=catchAsyncErrors(async(req,res,next)=>{
    console.log(req.body);
    const {firstName,lastName,email,phone,password,gender,dob,pinCode,role}=req.body || {};
    if(!firstName || !lastName || !email || !phone || !password || !gender || !dob || !pinCode || !role){
        return next(new ErrorHandler("Please Fill Full Form!",400));
    }
    const existingUser=await User.findOne({email});
    if(existingUser){
        return next(new ErrorHandler("User Already Registered!",400));
    } 
    const user=await User.create({
        firstName,
        lastName,
        email,
        phone,
        password,
        gender,
        dob,
        pinCode,
        role,
    });
    generateToken(user,"User Registered!",200,res);
});

export const login=catchAsyncErrors(async(req,res,next)=>{
    const {email,password,confirmPassword,role}=req.body || {};
    if(!email || !password || !confirmPassword || !role){
        return next(new ErrorHandler("Please Provide All Details!",400));
    }
    if(password !== confirmPassword){
        return next(new ErrorHandler("Password and Confirm password do not match!",400));
    }
    const user=await User.findOne({email}).select("+password");
    if(!user){
        return next(new ErrorHandler("Invalid Password or Email!",400));
    }
    const isPasswordMatched=await user.comparePassword(password);
    if(!isPasswordMatched){
        return next(new ErrorHandler("Invalid Password or Email!",400));
    }
    if(role !== user.role){
        return next(new ErrorHandler("User with this role not found!",400));
    }
    generateToken(user,"User Logged In successfully!",200,res);
});


export const addNewAdmin=catchAsyncErrors(async(req,res,next)=>{
    const {firstName,lastName,email,phone,password,gender,dob,pinCode}=req.body || {};
    if(!firstName || !lastName || !email || !phone || !password || !gender || !dob || !pinCode){
        return next(new ErrorHandler("Please Fill Full Form!",400));
    }
    const isRegistered=await User.findOne({email});
    if(isRegistered){
        return next(new ErrorHandler(`${isRegistered.role} with this Email already exists!`));
    }
    const admin=await User.create({
        firstName,
        lastName,
        email,
        phone,
        password,
        gender,
        dob,
        pinCode,
        role: "Admin",
    });
    res.status(200).json({
        success: true,
        message: "New Admin Registered!"
    });
});


export const getAllCounsellors=catchAsyncErrors(async(req,res,next)=>{
    const counsellor=await User.find({role:"Counselor"});
    res.status(200).json({
        success: true,
        counsellor,
    });
});


export const getUserDetails=catchAsyncErrors(async(req,res,next)=>{
    const user=req.user;
    res.status(200).json({
        success:true,
        user,
    });
}); 


export const logoutAdmin=catchAsyncErrors(async(req,res,next)=>{
    res.status(200).cookie("adminToken","",{
        httpOnly:true,
        expires:new Date(Date.now()),
    }).json({
        success:true,
        message:"Admin Logged Out Successfully!",
    });
});

export const logoutPatient=catchAsyncErrors(async(req,res,next)=>{
    res.status(200).cookie("patientToken","",{
        httpOnly:true,
        expires:new Date(Date.now()),
    }).json({
        success:true,
        message:"Patient Logged Out Successfully!",
    });
});

export const addNewCounsellor=catchAsyncErrors(async(req,res,next)=>{
    if(!req.files || Object.keys(req.files).length===0){
        return next(new ErrorHandler("Counsellor Avatar Required!",400));
    }
    const {counsAvatar}=req.files;
    const allowedFormates=["image/png","image/jpeg","image/jpg","image/webp"];
    if(!allowedFormates.includes(counsAvatar.mimetype)){
        return next(new ErrorHandler("File Format Not Supported!",400));
    }
    const {firstName,lastName,email,phone,password,gender,dob,pinCode,counsellorDepartment}=req.body || {};
    if(!firstName || !lastName || !email || !phone || !password || !gender || !dob || !pinCode || !counsellorDepartment){
        return next(new ErrorHandler("Please Provide Full Details!",400));
    }
    const isRegistered=await User.findOne({email});
    if(isRegistered){
        return next(new ErrorHandler(`${isRegistered.role} already registered with this email!`,400));
    }
    const cloudinaryResponse=await cloudinary.uploader.upload(counsAvatar.tempFilePath);
    if(!cloudinaryResponse || cloudinaryResponse.error){
        console.error("Cloudinary Error:",cloudinaryResponse.error || "Unknown Cloudinary error");
    }
    const counsellor=await User.create({
        firstName,
        lastName,
        email,
        phone,
        password,
        gender,
        dob,
        pinCode,
        counsellorDepartment,
        role: "Counselor",
        counsAvatar:{
            public_id: cloudinaryResponse.public_id,
            url: cloudinaryResponse.secure_url,
        },
    });
    res.status(200).json({
        success: true,
        message: "New Counsellor Registered!",
        counsellor
    });
});