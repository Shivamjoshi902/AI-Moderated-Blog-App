import mongoose from "mongoose";

const blockedWordSchema = new mongoose.Schema({
  word: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  addedAt: {
    type: Date,
    default: Date.now,
  },
});

const BlockedWord = mongoose.model(
  "BlockedWord",
  blockedWordSchema
);

export default BlockedWord;