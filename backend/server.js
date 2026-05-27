const dotenv=require("dotenv");
dotenv.config();
let app=require("./src/app.js")

let database=require("./src/config/database.js")

database();


app.listen(3000,()=>{
    console.log("server started successfully")
})