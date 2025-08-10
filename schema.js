const Joi = require('joi');

// Schema for validating listing data
module.exports.listingSchema = Joi.object({
  listing: Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    image: Joi.string().uri().allow("", null), // Optional image URL
    price: Joi.number().required().min(0),
    country: Joi.string().required(),
    location: Joi.string().required()
  }).required()
});

// Schema for validating review data
module.exports.reviewSchema = Joi.object({
  review: Joi.object({
    rating: Joi.number().required().min(1).max(5),
    comment: Joi.string().required()
  }).required()
});
