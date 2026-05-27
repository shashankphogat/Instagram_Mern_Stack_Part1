let express=require("express")
let userRoutes=require("./routes/userRoutes")
let cookieParser=require("cookie-parser");

let app = express()

app.use(express.json())

app.use(cookieParser());

app.use("/api/",userRoutes)



module.exports=app