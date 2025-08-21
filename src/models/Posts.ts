const moviesMongoose = require("mongoose");

const MovieSchema = new moviesMongoose.Schema({
  title: { type: String, required: true },
  year: { type: Number, required: true },
  genre: [{ type: String }],
  rating: { type: Number },
  director: { type: String },
  actors: [{ type: String }],
  plot: { type: String },
  poster: { type: String },
  trailer: { type: String },
  runtime: { type: String },
  awards: { type: String },
  country: { type: String },
  language: { type: String },
  boxOffice: { type: String },
  production: { type: String },
  website: { type: String },
  videoUrl: { type: String },
});

module.exports = moviesMongoose.model("Movie", MovieSchema);
