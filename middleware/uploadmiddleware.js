const multer = require("multer");
const path = require("path");
const fs = require("fs");

const uploadFolder = "uploads";

if (!fs.existsSync(uploadFolder)) {
  fs.mkdirSync(uploadFolder);
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadFolder);
  },
  filename: (req, file, cb) => {
  const userId = req.generatedUserId;  
  const ext = path.extname(file.originalname).toLowerCase();

  let fileType = "file";
  if (file.fieldname === "profileImage") fileType = "profile";
  if (file.fieldname === "resume") fileType = "resume";

  const finalName = `${userId}-${fileType}${ext}`;
  cb(null, finalName);
},

});


const fileFilter = (req, file, cb) => {
  if (file.fieldname === "profileImage") {
    
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed for profileImage"), false);
    }
  } else if (file.fieldname === "resume") {
    
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF files are allowed for resume"), false);
    }
  } else {
    cb(new Error("Unexpected field name"), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024,
  },
});

module.exports = upload;
