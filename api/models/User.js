const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    trim: true,
    lowercase: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  age: {
    type: Number,
    min: [18, 'Age must be at least 18'],
    max: [100, 'Age cannot exceed 100']
  },
  address: {
    street: String,
    city: String,
    country: String,
    zipCode: String
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true // createdAt এবং updatedAt auto add হবে
});

module.exports = mongoose.model('User', UserSchema);