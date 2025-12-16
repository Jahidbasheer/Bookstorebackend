  const users=require("../models/userModel")
  const jwt=require("jsonwebtoken")
// register
exports.registerController =async(req,res)=>{
    
    // logic
    const {username,email,password}=req.body
    console.log(username,email,password);
    
    try{

        const existingUser = await users.findOne({email})
        if(existingUser){
            res.status(400).json("Already Registered user.. ")
        }else{
            const newUser = new users({
                username,email,password,profile:""
            })
            await newUser.save() //saved to mongoDb
            res.status(200).json(newUser)
        }
    }catch(err){
        console.log(err);
        
        res.status(500).json(err)
    }
}

// login
exports.loginController =async(req,res)=>{
    
    // logic
    const {email,password}=req.body
    console.log(email,password);
    
    try{

        const existingUser = await users.findOne({email})
        if(existingUser){
            if(existingUser.password==password){
                const token = jwt.sign({userMail:existingUser.email},process.env.secretKey)
                res.status(200).json({existingUser,token})
            }else{
                res.status(401).json("Wrong Password")
            }
        }else{
           res.status(401).json("User Does not exist..")
        }
    }catch(err){
        console.log(err);
        
        res.status(500).json(err)
    }
}

// gooogle login
exports.googleLoginController =async(req,res)=>{
    
    // logic
    const {username,email,password,photo}=req.body
    console.log(username,email,password,photo);
    
    try{

        const existingUser = await users.findOne({email})
        if(existingUser){
        
                const token = jwt.sign({userMail:existingUser.email},process.env.secretKey)
                res.status(200).json({existingUser,token})
            
        }else{
           const newUser = new users({
                username,email,password,profile:photo
            })
            await newUser.save() //saved to mongoDb
            const token = jwt.sign({userMail:existingUser.email},"secretKey")
            res.status(200).json({existingUser:newUser,token})
        }
        
    }catch(err){
        console.log(err);
        
        res.status(500).json(err)
    }
}

// ........Admin...............

// get all users
exports.getAllUserController =async(req,res)=>{
    console.log("Inside get All user controller");
    const email = req.payload
    try{
        const allUsers = await users.find({email:{$ne:email}})
        res.status(200).json(allUsers)
    }catch(err){
        console.log(err);
        
        res.status(500).json(err)
    }
}

// edit admin profile 
exports.editAdminProfileController =async(req,res)=>{
    console.log("Inside edit admin profile controller");
    const {username,password,profile}=req.body
    const prof = req.file? req.file.filename:profile
    const email = req.payload
    try{
        const adminDetails = await users.findOneAndUpdate({email},{username,email,password,profile:prof},{new:true})
        // await adminDetails.save()
        res.status(200).json(adminDetails)
    }catch(err){
        console.log(err);
        
        res.status(500).json(err)
    }
}

// edit user profile 
exports.editUserProfileController =async(req,res)=>{
    console.log("Inside edit User profile controller");
    const {username,password,profile,bio}=req.body
    const prof = req.file? req.file.filename:profile
    const email = req.payload
    try{
        const userDetails = await users.findOneAndUpdate({email},{username,email,password,profile:prof,bio},{new:true})
        // await adminDetails.save()
        res.status(200).json(userDetails)
    }catch(err){
        console.log(err);
        
        res.status(500).json(err)
    }
}