let mongoose=require("mongoose");
require("dotenv").config();

async function connectToDB(){
    console.log("database connecting")
     console.log(process.env.MONGO_URI)
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("database connected successfully")
    }catch(err){
        console.log("problem in connecting to database")
    }
}

module.exports=connectToDB