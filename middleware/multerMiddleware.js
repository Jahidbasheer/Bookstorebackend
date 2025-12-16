// impor multer
 const multer = require('multer')

 const storage =multer.diskStorage({
    // path to store the file
    destination:(req,file,callback)=>{
        callback(null,'./uploads')
    },
    // name
    filename:(req,file,callback)=>{
        const fname = `image-${file.originalname}`
        callback(null,fname)
    }
 })

//to filter the file type "here only image files should be uploaded"  

 const fileFilter = (req,file,callback)=>{
    console.log(file);
    
    if(file.mimetype == 'image/png' || file.mimetype == 'image/jpeg' || file.mimetype == 'image/jpg' || file.mimetype == 'image/webp'){
        callback(null,true)
    }else{
        callback(null,false)
        return callback( new Error("Accept only JPEG ,JPG ,PNG files ......"))
    }
 }
 

//  create config

const multerConfig = multer({
    storage,
    fileFilter
})

module.exports = multerConfig