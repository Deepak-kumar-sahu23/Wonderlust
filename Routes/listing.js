const express = require("express");
const router = express.Router();
const wrapAsync = require("../utility/wrapAsync.js");
const ExpressError = require("../utility/ExpressError.js");
const { listingSchema } = require("../schema.js");
const Listing = require("../models/listing.js");
const { islogedin } = require("../middleware.js");

// Joi validation middleware
const validateListing = (req, res, next) => {
  let { error } = listingSchema.validate(req.body);
  if (error) {
    let errmsg = error.details.map((el) => el.message).join(", ");
    throw new ExpressError(400, errmsg);
  } else {
    next();
  }
};

// Index route
router.get("/", wrapAsync(async (req, res) => {
  const alllisting = await Listing.find({});
  //console.log(alllisting);
  // console.log(req.user);
  
  res.render("./listing/index.ejs", { alllisting,user:req.user });
}));

// New listing form
router.get("/new", islogedin, (req, res) => {
  res.render("listing/new.ejs");
});

// Create listing
router.post("/", islogedin, validateListing, wrapAsync(async (req, res) => {
  const listingData = req.body.listing;

  // Convert image from string to object
  if (listingData.image && typeof listingData.image === "string") {
    listingData.image = { url: listingData.image };
  }

  const listing = new Listing(listingData);
  listing.owner = req.user._id;
  await listing.save();

  req.flash("success", "New Listing Is Created");
  res.redirect(`/listing/${listing._id}`);
}));


// Show route
router.get("/:id", wrapAsync(async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id).populate("reviews").populate("owner");
  if (!listing) {
    req.flash("error", "Listing you requested does not exist");
    return res.redirect("/listing");
  }
  res.render("listing/show.ejs", { listing });
}));

// Edit route
router.get("/:id/edit", islogedin, wrapAsync(async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);
  if (!listing) {
    req.flash("error", "Listing you requested does not exist");
    return res.redirect("/listing");
  }
  res.render("listing/edit.ejs", { listing });
}));

// Update route
router.put("/:id", islogedin, validateListing, wrapAsync(async (req, res) => {
  const { id } = req.params;

  // Extract listing data
  const listData = req.body.listing;

  // Convert image string into an object if needed
  if (listData.image && typeof listData.image === "string") {
    listData.image = { url: listData.image };
  }

  // Update listing using the spread operator to avoid nesting under `list`
  const listing = await Listing.findByIdAndUpdate(id, listData, { new: true });

  req.flash("success", "Listing has been updated");
  res.redirect(`/listing/${listing._id}`);
}));


// Delete route
router.delete("/:id", islogedin, wrapAsync(async (req, res) => {
  const { id } = req.params;
  await Listing.findByIdAndDelete(id);
  req.flash("success", "Listing has been deleted");
  res.redirect("/listing");
}));

module.exports = router;
