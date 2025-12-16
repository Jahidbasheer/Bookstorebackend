// import mongoos
const mongoose=require("mongoose")

const connectionString = process.env.DATABASE

mongoose.connect(connectionString).then(()=>{
    console.log("MongoDb connection successful!!");
}).catch((err)=>{
    console.log("MongoDb connection Failed!!");
    console.log(err);
    
    
})
