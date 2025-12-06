const mongoose = require("mongoose");

const UsersProfileSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  age: {
    type: Number,
    required: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,   
  },

  userID: {
    type: String,
    unique: true,   
  },

  
  profileImageData: {
    imageName: {
      type: String,
    },
    filePath: {
      type: String,
    },
    uploadDate: {
      type: Date,
      default: Date.now,
    },
  },

  
  resume: {
    fileName: {
      type: String,
    },
    filePath: {
      type: String,
    },
    uploadDate: {
      type: Date,
      default: Date.now,
    },
  },
});

module.exports = mongoose.model("UserProfile", UsersProfileSchema);
