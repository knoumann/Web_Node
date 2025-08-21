import { Request, Response } from "express";
import { sendResponse } from "../utils";

const Movie = require("../models/Posts");

export const postController = {
  getPosts: async (req: Request, res: Response) => {
    try {
      const token = true; // Simulating authentication
      const movies = await Movie.find();
      if (!token) {
        // Unauthorized request
        return sendResponse(
          res,
          401,
          false,
          "Unauthorized. Please provide a valid token."
        );
      }

      sendResponse(res, 200, true, "Movies fetched successfully", movies);
    } catch (error) {
      console.error("Error:", error);
      sendResponse(res, 500, false, "Error fetching movies", error.message);
    }
  },

  // createPost: async (req: Request, res: Response) => {
  //   try {
  //     const {
  //       title,
  //       year,
  //       genre,
  //       rating,
  //       director,
  //       actors,
  //       plot,
  //       poster,
  //       trailer,
  //       runtime,
  //       awards,
  //       country,
  //       language,
  //       boxOffice,
  //       production,
  //       website,
  //       videoUrl,
  //     } = req.body;

  //     const newMovie = new Movie({
  //       title,
  //       year,
  //       genre,
  //       rating,
  //       director,
  //       actors,
  //       plot,
  //       poster,
  //       trailer,
  //       runtime,
  //       awards,
  //       country,
  //       language,
  //       boxOffice,
  //       production,
  //       website,
  //       videoUrl,
  //     });

  //     await newMovie.save();
  //     res
  //       .status(201)
  //       .json({ message: "Movie added successfully!", movie: newMovie });
  //   } catch (err) {
  //     res.status(400).json({ message: err.message });
  //   }
  // },
  createPost: async (req: Request, res: Response) => {
    try {
      const movies = Array.isArray(req.body) ? req.body : [req.body];

      const newMovies = await Movie.insertMany(movies);

      res.status(201).json({
        message: `${newMovies.length} movie(s) added successfully!`,
        movies: newMovies,
      });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },
};
