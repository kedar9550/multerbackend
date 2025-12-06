const express = require("express");
const Userdata = require("../models/Userdatamodel");




const newRegistration = async (req, res) => {
  try {

    const userID = req.generatedUserId; 

    const { name, age, email } = req.body;

    
    const profileImage = req.files?.profileImage?.[0] || null;
    const resume = req.files?.resume?.[0] || null;

    console.log("Profile Image:", profileImage);
    console.log("Resume:", resume);

    if (!name || !email) {
      return res.status(400).json({
        message: "Name & Email are required",
      });
    }

    const userExists = await Userdata.findOne({ email });
    if (userExists) {
      return res.status(400).json({
        message: "User Already Exists",
      });
    }

    

    const newUserData = {
      name,
      age,
      email,
      userID,
    };

  
    if (profileImage) {
      newUserData.profileImageData = {
        imageName: profileImage.filename,
        filePath: profileImage.path.replace(/\\/g,'/'),
        uploadDate: new Date(),
      };
    }

    
    if (resume) {
      newUserData.resume = {
        fileName: resume.filename,
        filePath: resume.path.replace(/\\/g,'/'),
        uploadDate: new Date(),
      };
    }

    console.log("DATA GOING TO DB:", newUserData);

    const newUser = new Userdata(newUserData);
    await newUser.save();

    res.status(200).json({
      message: "User Added Successfully",
      newUser,
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({
      message: "Server Error",
      error: e.message,
    });
  }
};

const getSingleUser = async(req,res)=>{

  try{
    const {userID} = req.params;
    const user = await Userdata.findOne({userID})
    if(!user) return  res.status(400).json({message:'usernotfound'})

    res.status(200).json({message:'User found',user})  


  }
  catch(e){
    res.status(500).json({message:'error occured',error:e.message})
  }
  


}

const getalluserdata=async(req,res)=>{
  try{
     const data = await Userdata.find()
     res.status(200).json({message:'success',data})
  }
  catch(e){
    res.status(500).json({message:'error occured',error:e.message})
  }

}

module.exports = { newRegistration,getSingleUser,getalluserdata };
