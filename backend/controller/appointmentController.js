import {catchAsyncErrors} from "../middlewares/catchAsyncErrors.js";
import ErrorHandler from "../middlewares/errorMiddleware.js";
import {Appointment} from "../models/appointmentSchema.js";
import {User} from "../models/userSchema.js";

export const postAppointment=catchAsyncErrors(async(req,res,next)=>{
    const {firstName,lastName,email,phone,pinCode,dob,gender,appointment_date,department,counsellor_firstName,counsellor_lastName,hasVisited,address}=req.body || {};
    if(!firstName || !lastName || !email || !phone || !pinCode || !dob || !gender || !appointment_date || !department || !counsellor_firstName || !counsellor_lastName || !address){
        return next(new ErrorHandler("Please Fill Full Form!",400));
    }
    const isConflict= await User.find({
        firstName:counsellor_firstName,
        lastName:counsellor_lastName,
        role:"Counselor",
        counsellorDepartment:department,
    });
    if(isConflict.length===0){
        return next(new ErrorHandler("Counsellor Not Found!",404));
    }
    if(isConflict.length>1){
        return next(new ErrorHandler("Counsellor Conflict! Please Contact Through Email or Phone!",404));
    }
    const counsellorId=isConflict[0]._id;
    const patientId=req.user._id;
    const appointment=await Appointment.create({
        firstName,
        lastName,
        email,
        phone,
        pinCode,
        dob,
        gender,
        appointment_date,
        department,
        counsellor:{
            firstName:counsellor_firstName,
            lastName:counsellor_lastName,
        },
        hasVisited,
        address,
        counsellorId,
        patientId,
    });
    res.status(200).json({
        success:true,
        message:"Appointment Send Successfully!",
    });
});

export const getAllAppointments=catchAsyncErrors(async(req,res,next)=>{
    const appointment=await Appointment.find();
    res.status(200).json({
        success:true,
        appointment,
    });
});

export const updateAppointmentStatus=catchAsyncErrors(async(req,res,next)=>{
    const {id}=req.params;
    let appointment=await Appointment.findById(id);
    if(!appointment){
        return next(new ErrorHandler("Appointment Not Found!",404));
    }
    appointment=await Appointment.findByIdAndUpdate(id,req.body,{
        new:true,
        runValidators:true,
        useFindAndModify: false,
    });
    res.status(200).json({
        success:true,
        message:"Appointment Status Updated!",
        appointment,
    });
});


export const deleteAppointment=catchAsyncErrors(async(req,res,next)=>{
    const {id}=req.params;
    let appointment=await Appointment.findById(id);
    if(!appointment){
        return next(new ErrorHandler("Appointment Not Found!",404));
    }
    await appointment.deleteOne();
    res.status(200).json({
        success:true,
        message:"Appointment Deleted!",
    });
});