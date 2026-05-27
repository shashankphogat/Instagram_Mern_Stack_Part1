let express=require("express");
let userController=require("../controllers/userControllers")

let routes=express.Router();

routes.post("/register",userController.registerController)

routes.post("/login",userController.loginController)

module.exports=routes;