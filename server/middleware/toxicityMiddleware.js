import checkToxicity from "../utils/checkToxicity.js";

const toxicityMiddleware = async (req, res, next) => {

    try {

        const { comment } = req.body;

        if (!comment) {

            return res.status(400).json({
                success: false,
                message: "Comment text is required",
            });
        }

        const isToxic = await checkToxicity(comment);

        if (isToxic) {

            return res.status(400).json({
                success: false,
                message:
                    "Toxic comment detected. Please modify your comment.",
            });
        }

        next();

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: "Error checking toxicity",
            error: error.message,
        });
    }
};

export default toxicityMiddleware;