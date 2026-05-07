import { isCommentBlocked } from "../utils/checkComment.js";

const blocklistMiddleware = async (req, res, next) => {

  try {

    const { comment } = req.body;

    if (!comment) {

      return res.status(400).json({
        message: "Comment text is required",
      });
    }

    const result = await isCommentBlocked(comment);

    if (result.blocked) {

      return res.status(403).json({
        status: "BLOCKED",
        blockedWord: result.matchedWord,
        message: `Comment contains blocked word: ${result.matchedWord}`,
      });
    }

    next();

  } catch (error) {

    return res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};

export default blocklistMiddleware;