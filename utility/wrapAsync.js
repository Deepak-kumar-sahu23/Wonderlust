module.exports=(n)=>{
    return (req,res,next)=>{
        n(req,res,next).catch(next);
    }
}