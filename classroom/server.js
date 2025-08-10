const express=require("express"); 
const app=express();
//const cookies=require("cookie-parser");
const session=require("express-session");
const path=require("path");
const flash=require("connect-flash");

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));



const data={
    secret:"mysupersecretstring",
    resave:false,
    saveUninitialized:true,
}
app.use(session(data));
app.use(flash())
app.get("/cook",(req,res)=>{
    
    res.send("sucessfully find");
});
app.get("/register",(req,res)=>{
    let {name="anonymous"}=req.query;
    req.session.name=name;
    if(name=="anonymous"){
        req.flash("error","user is not registered");
    }
    else{
        req.flash("sucess","User Is Sucessfully Registered");

    }
    res.redirect("/acess");
});
app.use((req,res,next)=>{
    res.locals.error=req.flash("error");
    res.locals.message=req.flash("sucess");
    next();
});
app.get("/acess",(req,res)=>{
    let reuse=req.session.name;
    
    res.render("page.ejs",{name:reuse});
});

// app.get("/count",(req,res)=>{
//     if(req.session.count){
//         req.session.count++;
//     }
//     else{
//         req.session.count=1;
//     }
//     res.send(`the count of a req is :${req.session.count}`);
// });

//const cookieParser = require("cookie-parser");

// app.use(cookies("secretcode"));

//#cookies

// app.get("/cookies",(req,res)=>{
//     res.cookie("great","hello");
//     res.cookie("madein","india");
//     res.send("send you some cookies");
//     //console.log(req.cookie);
// });

// app.get("/",(req,res)=>{
//     let {madam}=req.cookies;
//     res.send(`my sister is ${madam}`);

// });
// app.get("/signedcookies",(req,res)=>{
//     res.cookie("guru","madhav",{signed:true});
//     res.send("done!");

// });
// app.get("/verified",(req,res)=>{
//     res.send(req.signedCookies);
//     res.send("verified");
// })



// app.get("/hello",(req,res)=>{
//     console.log(req.cookies);

//     res.send("hello i am deepak ");
    
// });
app.listen(808,()=>{
    console.log("app listen in the request in port 8080");
});
