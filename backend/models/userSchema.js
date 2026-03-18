import mongoose from "mongoose";
import validator from "validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, "First Name is required"],
    minlength: [3, "First Name must contain at least 3 characters!"],
  },

  lastName: {
    type: String,
    required: [true, "Last Name is required"],
    minlength: [3, "Last Name must contain at least 3 characters!"],
  },

  email: {
    type: String,
    required: [true, "Email is required"],
    validate: [validator.isEmail, "Please provide a valid email!"],
  },

  phone: {
    type: String,
    required: [true, "Phone number is required"],
    minlength: [10, "Mobile number must contain 10 digits!"],
    maxlength: [10, "Mobile number must contain 10 digits!"],
  },
 pinCode: {
    type: String,
    required: true,
    minlength: [6, "Pin Code must contain 6 digits!"],
    maxlength: [6, "Pin Code must contain 6 digits!"], 
  },
  dob:{
    type:Date,
    required: [true,"DOB is required!"],
  },
  gender: {
    type: String,
    required: true,
    enum: ["Male", "Female"],
  },
  password: {
    type: String,
    required: true,
    minlength: [8, "Password must contain 8 characters!"],
    select: false,
  },
  role:{
    type: String,
    required: true,
    enum: ["Admin","Patient","Counselor"],
  },
  counsellorDepartment:{
    type:String,
  },
  counsAvatar:{
    public_id:String,
    url: String,
  }  
});



userSchema.pre("save", async function(next){
    if(!this.isModified("password")){
        next();
    }
    this.password=await bcrypt.hash(this.password,10);
});

userSchema.methods.comparePassword= async function(enteredPassword){
    return await bcrypt.compare(enteredPassword,this.password);
};

userSchema.methods.generateJsonWebToken=function(){
    return jwt.sign({id: this._id},process.env.JWT_SECRET_KEY, {
        expiresIn: process.env.JWT_EXPIRES,
    });
};

export const User = mongoose.model("User", userSchema);