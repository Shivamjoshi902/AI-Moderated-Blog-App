import express from "express";
import BlockedWord from "../model/BlockedWord.js";

const router = express.Router();

router.post("/add", async (req, res) => {

  try {

    const { word } = req.body;

    const newWord = new BlockedWord({ word });

    await newWord.save();

    res.status(201).json({
      message: "Blocked word added",
      data: newWord,
    });

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });
  }
});

router.get("/list", async (req, res) => {

  const words = await BlockedWord.find({});

  res.json(words);
});

router.delete("/delete/:id", async (req, res) => {

  try {

    await BlockedWord.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Blocked word deleted",
    });

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });
  }
});

export default router;