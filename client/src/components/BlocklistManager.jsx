import axios from "axios";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import toast, { Toaster } from "react-hot-toast";

const BlocklistManager = () => {

    const { user } = useSelector(
        (state) => state.userSliceApp
    );

    const [word, setWord] = useState("");
    const [blockedWords, setBlockedWords] = useState([]);

    // Fetch blocked words
    const fetchBlockedWords = async () => {

        try {

            const response = await axios.get(
                "/api/blocklist/list"
            );

            setBlockedWords(response.data);

        } catch (error) {

            console.log(error.message);
        }
    };

    useEffect(() => {
        fetchBlockedWords();
    }, []);

    // Add blocked word
    const addBlockedWord = async (e) => {

        e.preventDefault();

        if (!word.trim()) {
            toast.error("Word required");
            return;
        }

        try {

            const response = await axios.post(
                "/api/blocklist/add",
                { word },
                {
                    headers: {
                        Authorization: user.token,
                    },
                }
            );

            toast.success(response.data.message);

            setBlockedWords([
                ...blockedWords,
                response.data.data,
            ]);

            setWord("");

        } catch (error) {

            toast.error(
                error.response?.data?.error ||
                "Failed to add word"
            );
        }
    };

    // Delete blocked word
    const deleteWord = async (id) => {

        try {

            await axios.delete(
                `/api/blocklist/delete/${id}`,
                {
                    headers: {
                        Authorization: user.token,
                    },
                }
            );

            setBlockedWords(
                blockedWords.filter(
                    (item) => item._id !== id
                )
            );

            toast.success("Word deleted");

        } catch (error) {

            toast.error("Delete failed");
        }
    };

    return (
        <div className="w-full p-6">

            <h1 className="text-3xl font-bold mb-6">
                Blocked Words Manager
            </h1>

            {/* Add Word Form */}

            <form
                onSubmit={addBlockedWord}
                className="flex gap-3 mb-8"
            >

                <input
                    type="text"
                    placeholder="Enter blocked word"
                    value={word}
                    onChange={(e) =>
                        setWord(e.target.value)
                    }
                    className="border px-4 py-2 rounded-md w-72 outline-none"
                />

                <button
                    type="submit"
                    className="bg-red-500 text-white px-5 py-2 rounded-md"
                >
                    Add
                </button>

            </form>

            {/* Words List */}

            <div className="grid gap-3">

                {
                    blockedWords.map((item) => {

                        return (

                            <div
                                key={item._id}
                                className="border rounded-md px-4 py-3 flex justify-between items-center"
                            >

                                <p className="font-medium">
                                    {item.word}
                                </p>

                                <button
                                    onClick={() =>
                                        deleteWord(item._id)
                                    }
                                    className="bg-red-500 text-white px-3 py-1 rounded-md"
                                >
                                    Delete
                                </button>

                            </div>
                        );
                    })
                }

            </div>

            <Toaster />

        </div>
    );
};

export default BlocklistManager;