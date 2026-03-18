import mongoose from "mongoose";
import validator from "validator";

const messageSchema = new mongoose.Schema({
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

  message: {
    type: String,
    required: [true, "Message is required!"],
    minlength: [10, "Message must contain at least 10 characters!"],
  },
});

export const Message = mongoose.model("Message", messageSchema);