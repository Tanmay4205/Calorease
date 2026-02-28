import { Zap, Share2, Menu, ChevronDown, LogOut } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const Header = ({ selectedDate, onDateChange }) => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const handleLogout = async () => {
        try {
            await API.post("/auth/logout");
            localStorage.removeItem("user");
            navigate("/"); // or "/login" depending on your routes
        } catch (error) {
            console.error("Logout failed", error);
        }
    };

    // Format date as YYYY-MM-DD in local timezone (avoids UTC shift from toISOString)
    const toLocalDateStr = (d) => {
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    // Dynamically generate 7 days centered on selectedDate
    const generateDays = () => {
        const center = new Date(selectedDate + "T00:00:00");
        const result = [];
        for (let i = -3; i <= 3; i++) {
            const d = new Date(center);
            d.setDate(d.getDate() + i);
            const fullDate = toLocalDateStr(d);
            result.push({
                day: d.toLocaleDateString("en-US", { weekday: "short" }),
                date: d.getDate(),
                fullDate,
                active: fullDate === selectedDate,
            });
        }
        return result;
    };

    const days = generateDays();

    return (
        <header className="bg-white px-4 pt-4 pb-2 border-b border-gray-100 sticky top-0 z-50">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                    <Menu className="w-6 h-6 text-gray-700 cursor-pointer" />
                    <div className="flex items-center gap-1 cursor-pointer">
                        <h1 className="text-xl font-semibold text-gray-800">
                            {user ? `Hi, ${user.name.split(' ')[0]}` : 'Today'}
                        </h1>
                        <ChevronDown className="w-4 h-4 text-gray-600 self-center mt-1" />
                    </div>
                </div>
                <div className="flex items-center gap-5">
                    <div className="flex items-center gap-1">
                        <Zap className="w-5 h-5 text-gray-800 fill-current" />
                        <span className="text-lg font-medium text-gray-800">1</span>
                    </div>
                    {/* Logout Button */}
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-1 text-red-500 hover:text-red-700 transition"
                        title="Logout"
                    >
                        <LogOut className="w-5 h-5" />
                    </button>
                    <Share2 className="w-6 h-6 text-gray-700 cursor-pointer" />
                </div>
            </div>

            <div className="flex justify-between items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {days.map((item, idx) => (
                    <div
                        key={idx}
                        onClick={() => onDateChange(item.fullDate)}
                        className={`flex flex-col items-center min-w-[45px] py-2 rounded-2xl transition-all cursor-pointer ${item.active
                            ? "bg-green-100 ring-1 ring-green-600/20"
                            : "hover:bg-gray-50"
                            }`}
                    >
                        <span className={`text-[10px] font-medium uppercase tracking-wider ${item.active ? "text-green-800" : "text-gray-400"}`}>
                            {item.day}
                        </span>
                        <span className={`text-sm font-semibold mt-0.5 ${item.active ? "text-green-900" : "text-gray-700"}`}>
                            {item.date}
                        </span>
                    </div>
                ))}
            </div>
        </header>
    );
};

export default Header;
