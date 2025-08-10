module.exports.islogedin=(req,res,next)=>{
    console.log(req.user);
   
    if(!req.isAuthenticated()){
        req.session.redirectUrl=req.originalUrl; 
        req.flash("error","you must be login to create listing!");
        return res.redirect("/login");
        
    }
    next()
}
module.exports.fun=(req,res,next)=>{
    
    if(req.session.redirectUrl){
        res.locals.redirectUrl=req.session.redirectUrl;
    }
    next();
}

