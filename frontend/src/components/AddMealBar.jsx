import { useState } from "react";
import { Bookmark, Image, Camera, Loader2 } from "lucide-react";
import API from "../services/api";

const AddMealBar = ({ refresh }) => {
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!input.trim() || loading) return;

        setLoading(true);
        try {
            await API.post("/meals/setupmeal", { name: input });
            setInput("");
            refresh();
        } catch (err) {
            console.error("Failed to add meal:", err);
            alert(err.response?.data?.message || "Failed to add meal. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md px-4 py-4 border-t border-gray-100 flex justify-center z-50">
            <div className="w-full max-w-3xl flex items-center gap-3">
                <form onSubmit={handleSubmit} className="flex-1 relative">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        disabled={loading}
                        placeholder="What did you eat or exercise?"
                        className="w-full bg-[#f1f3f5] text-gray-800 placeholder-gray-500 py-3.5 px-5 rounded-full outline-none ring-1 ring-transparent focus:ring-blue-200 transition-all text-sm font-medium pr-12"
                    />
                    {loading && (
                        <div className="absolute right-4 top-1/2 -translate-y-1/2">
                            <Loader2 className="w-5 h-5 text-indigo-500 animate-spin" />
                        </div>
                    )}
                </form>
                <div className="flex items-center gap-4 text-gray-500 shrink-0">
                    <Bookmark className="w-6 h-6 hover:text-indigo-600 cursor-pointer transition-colors" />
                    <Image className="w-6 h-6 hover:text-indigo-600 cursor-pointer transition-colors" />
                    <Camera className="w-6 h-6 hover:text-indigo-600 cursor-pointer transition-colors" />
                </div>
            </div>
        </div>
    );
};

export default AddMealBar;
