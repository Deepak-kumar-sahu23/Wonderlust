const express=require("express");
const router=express.Router();
const User=require("../models/user.js")
const wrapAsync=require("../utility/wrapAsync.js");
const passport=require("passport");
const {fun}=require("../middleware.js");
router.get("/signup",(req,res)=>{
    res.render("./users/signup.ejs");
});
router.post("/signup",wrapAsync(async(req,res,next)=>{
    try{
    let {email,username,password}=req.body;
    const newuser=new User({email,username});
    const registerUser=await User.register(newuser,password);//it create a hash value of password,create new user ,save their value
    console.log(registerUser);
    // req.login(registerUser,(err)=>{
    //     if(err) return next(err);
    // });
    req.flash("sucess","welcome to Wonderlust");
    res.redirect("/listing");
    }catch(err){
        req.flash("error",err.message);
        res.redirect("/signup");
    }
    
}));
router.get("/logout",(req,res,next)=>{
    req.logout((err)=>{
        if(err){
            return next(err);
        }
        req.flash("sucess","log out sucessfully");
        res.redirect("/listing");
    });
    
});
router.get("/login",(req,res)=>{
    res.render("./users/login.ejs");
});
router.post("/login",passport.authenticate("local",{
    failureRedirect:"/login",
    failureFlash:true,
}),

async(req,res)=>{
    req.flash("sucess","Welcome Back to Wanderlust");
    res.redirect("/listing");
});

module.exports=router; 