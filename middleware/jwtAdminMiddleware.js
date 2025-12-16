const jwt = require('jsonwebtoken')

const jwtAdminMiddleware = (req,res,next)=>{
    console.log("Inside jwt AdminMiddleware");

    const token = req.headers['authorization'].split(' ')[1]
    console.log(token);

    try{
        const jwtResponse = jwt.verify(token,process.env.secretKey)
        console.log(jwtResponse);
        req.payload = jwtResponse.userMail
        if(req.payload =="bookAdmin@gmail.com"){
            next()
        }else{
           res.status(401).json("invalid User..") 
        }
        
        
    }catch(err){
        res.status(401).json("invalid token")
    }

    
    
}

module.exports =jwtAdminMiddleware