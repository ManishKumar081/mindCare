import mongoose from "mongoose";
import validator from "validator";


const appointmentSchema = new mongoose.Schema({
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
  appointment_date:{
    type: String,
    required: true,
  },
  department:{
    type: String,
    required: true,
  },
  counsellor:{
    firstName:{
        type: String,
        required: true,
    },
    lastName:{
        type: String,
        required: true,
    }
  },
  hasVisited:{
    type:Boolean,
    default: false,
  },
  counsellorId:{
    type: mongoose.Schema.ObjectId,
    required: true,
  },
  patientId:{
    type: mongoose.Schema.ObjectId,
    required: true,
  },
  address:{
    type:String,
    required: true,
  },
  status:{
    type:String,
    enum:["Pending","Acceped","Rejected"],
    default: "Pending",
  },
});

export const Appointment=mongoose.model("Appointment",appointmentSchema);
