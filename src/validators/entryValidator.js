const Joi = require("joi");

const entrySchema = Joi.object({
  title: Joi.string().min(1).required(),
  type: Joi.string().valid("Movie", "TV Show").required(),
  director: Joi.string().min(1).required(),
  budget: Joi.number().required(),
  location: Joi.string().allow("").required(),
  duration: Joi.number().integer().min(0).required(),
  year: Joi.number().integer().required()
});

module.exports = { entrySchema };
