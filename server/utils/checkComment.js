import BlockedWord from "../model/BlockedWord.js";

export async function isCommentBlocked(comment) {

  const blockedWords = await BlockedWord.find({});

  const lowerComment = comment.toLowerCase();

  for (let item of blockedWords) {

    if (lowerComment.includes(item.word)) {

      return {
        blocked: true,
        matchedWord: item.word,
      };
    }
  }

  return {
    blocked: false,
  };
}