const checkToxicity = async (text) => {

    try {

        const response = await fetch(
            `${process.env.ML_API_URL}/predict`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    text,
                }),
            }
        );

        const data = await response.json();

        return data?.toxic === true;

    } catch (error) {

        console.log(
            "ML toxicity check failed:",
            error.message
        );

        return false;
    }
};

export default checkToxicity;