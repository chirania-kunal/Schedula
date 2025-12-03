const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, 'Please provide first name'],
    trim: true,
    maxlength: [20, 'Name cannot be more than 20 characters']
  },
  lastName: {
    type: String,
    required: [true, 'Please provide last name'],
    trim: true,
    maxlength: [20, 'Name cannot be more than 20 characters']
  },
  email: {
    type: String,
    required: [true, 'Please provide an email'],
    unique: true,
    index:true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    minlength: [6, 'Password must be at least 6 characters'],
    select: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  lastLogin: {
    type: Date,
    default: null
  },
  timezone: {
    type: String,
    default: 'UTC'  // This is where user's timezone will be stored
  },
  image:{
    type:String
  },
  dailyActivity: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'DailyActivity'
  }],
  preferences: {
    theme: {
      type: String,
      enum: ['light', 'dark'],
      default: 'light'
    },
    weekStartDay: {
      type: String,
      enum: ['sunday', 'monday'],
      default: 'monday'
    },
    reminderMode: {
      type: String,
      enum: ['notification', 'call'],
      default: 'notification'
    }
  },
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
