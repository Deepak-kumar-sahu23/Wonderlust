const express=require("express");
const router=express.Router({mergeParams:true});
const wrapAsync=require("../utility/wrapAsync.js");
const ExpressError=require("../utility/ExpressError.js");
const {listingSchema,reviewSchema}=require("../schema.js");
const list=require("../models/listing.js");
const Review=require("../models/review.js");
const listing=require("../Routes/listing.js");

//review route
router.post("/", wrapAsync(async(req,res)=>{
  let {id}=req.params;
  let resu=await list.findById(req.params.id);
  let newreview=new Review(req.body.review);

  resu.reviews.push(newreview);
  await newreview.save();
  await resu.save();
  req.flash("sucess","New Review  Is Created");
  res.redirect(`/listing/${id}`);
  console.log("review send sucessfully");
}));
//delete the review route
router.delete("/:reviewid",wrapAsync(async(req,res)=>{
  let{id,reviewid}=req.params;
  await list.findByIdAndUpdate(id,{$pull:{reviews:reviewid}});
  await Review.findByIdAndDelete({_id:reviewid});
  req.flash("sucess","New Review Is Deleted");
  res.redirect(`/listing/${id}`);

}));


module.exports=router;