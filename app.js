const express=require("express");
const app=express();
const mongoose=require("mongoose");
const list=require("./models/listing.js");
const fetch=require("./init/data.js");
const path=require("path");
const methodOverride=require("method-override");
const ejsmate=require("ejs-mate");
const wrapAsync=require("./utility/wrapAsync.js");
const ExpressError=require("./utility/ExpressError.js");
const {listingSchema,reviewSchema}=require("./schema.js");
const session=require("express-session");
const flash=require("connect-flash");
const passport=require("passport");
const LocalStrategy=require("passport-local");
const User=require("./models/user.js");


const listingRoute=require("./Routes/listing.js");
const reviewRoute=require("./Routes/review.js");
const userRoute=require("./Routes/user.js");

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));  //to add the views default 
app.use(express.urlencoded({extended:true}));  //middleware of parseing of data
app.use(methodOverride("_method"));//parse of method
app.engine("ejs",ejsmate);   //creation of template
app.use(express.static(path.join(__dirname,"/public")));
main().then((res)=>{
  console.log("connect to db");
    
}).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
}




// const validateListing=(req,res,next)=>{
//   let {error}=listingSchema.validate(req.body);
//   console.log(error);
//   if(error){
//     let errmsg=error.details.map((el)=>{el.message}).join(",");
//     throw new ExpressError(400,errmsg);
//   }else{
//     next();
//   }
//}
// const validateReview=(req,res,next)=>{
//   let {error}=reviewSchema.validate(req.body);
//   console.log(error);
//   if(error){
//     let errmsg=error.details.map((el)=>{el.message}).join(",");
//     throw new ExpressError(400,errmsg);
//   }else{
//     next();
//   }
// }


const sessionOption={
  secret:"mysupersecretcode",
  resave:false,
  saveUninitialized:true,
  cookie:{
    expires:Date.now()+7*24*60*60*1000,
    maxAge:7*24*60*60*1000,
    httpOnly:true,
  }
}
//app.use(session(sessionOption));

app.use(session(sessionOption));
app.use(flash());
app.use((req,res,next)=>{
  res.locals.sucess=req.flash("sucess");
  res.locals.error=req.flash("error");
  res.locals.currUser=req.user;
  next();
});


app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

app.use("/listing",listingRoute);  
app.use("/listing/:id/review",reviewRoute);
app.use("/",userRoute);



passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());
// passport.serializeUser((user, done) => {
//   done(null, user._id); // store user's id in session
// });

// passport.deserializeUser(async (id, done) => {
//   try {
//     const user = await User.findById(id);
//     done(null, user); // this becomes req.user
//   } catch (err) {
//     done(err);
//   }
// });




// app.get("/registerUser",async(req,res)=>{
//   const fakeUser=new User({
//     email:"abc@gmail.com",
//     username:"abc"
//   });
//   let registration=await User.register(fakeUser,"helloworld");
//   res.send(registration);
// })

app.get("/",(req,res)=>{
    res.send("working   sucessfully");
});
app.get("/textlisting",(req,res)=>{
  res.send("listing work");
});
/*app.get("/text", async(req,res)=>{
  let Sample=new list({
    title:"my new villa",
    description:"by the beach",
    price:1200,
    location:"berhampur",
    country:"india",
  });
  
 await Sample.save().then((res)=>{
    console.log("its saved sucessfully");
  }).catch((err)=>{
    console.log(err);
  });
});
*/
app.all(/.*/ ,(req,res,next)=>{
  next(new ExpressError(404,"page not found!"));
});

app.use((err,req,res,next)=>{
  let {status=500, message="something went wrong"}=err;
  status=parseInt(status);
  res.status(status);
  res.render("error.ejs",{message});
  //res.status(status).send(message);
});


app.listen(8085,()=>{
    console.log("server is  running in the port of 8085");
});

