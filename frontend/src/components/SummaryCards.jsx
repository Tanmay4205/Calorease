import { Flame, Target } from "lucide-react";

const SummaryCards = ({ summary }) => {
    const { consumed, targets, remaining } = summary;

    return (
        <div className="space-y-4 px-4">
            {/* Reminder Banner */}
            <div className="bg-yellow-50 rounded-2xl p-4 flex items-center justify-between border border-yellow-100/50 shadow-sm transition-all hover:shadow-md cursor-pointer">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-yellow-100/50 rounded-full flex items-center justify-center">
                        <span className="text-xl">⏰</span>
                    </div>
                    <div>
                        <p className="text-sm font-semibold text-gray-800">Stay on track every day</p>
                        <p className="text-xs text-gray-500">Tap to set daily reminders</p>
                    </div>
                </div>
                <button className="text-gray-400 hover:text-gray-600">
                    <span className="text-xl">×</span>
                </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
                {/* Calories Card */}
                <div className="bg-[#eff6ff] rounded-[24px] p-5 shadow-sm border border-blue-50">
                    <div className="flex items-center gap-2 mb-4">
                        <Flame className="w-4 h-4 text-orange-500 fill-current" />
                        <span className="text-sm font-bold text-slate-800">Calories</span>
                    </div>
                    <div className="grid grid-cols-3 gap-1">
                        <div className="flex flex-col">
                            <span className="text-lg font-bold text-slate-800">{consumed.calories}</span>
                            <span className="text-[10px] font-medium text-slate-500 uppercase">Food</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-lg font-bold text-slate-800">0</span>
                            <span className="text-[10px] font-medium text-slate-500 uppercase">Exercise</span>
                        </div>
                        <div className="flex flex-col text-right">
                            <span className="text-lg font-bold text-slate-800">{remaining.calories}</span>
                            <span className="text-[10px] font-medium text-slate-500 uppercase">Remaining</span>
                        </div>
                    </div>
                </div>

                {/* Macros Card */}
                <div className="bg-[#f5f3ff] rounded-[24px] p-5 shadow-sm border border-purple-50">
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-4 h-4 rounded-full border-2 border-pink-500 flex items-center justify-center">
                            <div className="w-1.5 h-1.5 rounded-full bg-pink-500"></div>
                        </div>
                        <span className="text-sm font-bold text-slate-800">Macros</span>
                    </div>
                    <div className="flex justify-between gap-2">
                        <div className="flex flex-col items-center">
                            <span className="text-[13px] font-bold text-slate-800">{consumed.carbs}/{targets.carbs}</span>
                            <span className="text-[10px] font-medium text-slate-500 whitespace-nowrap">Carbs (g)</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-[13px] font-bold text-slate-800">{consumed.protein}/{targets.protein}</span>
                            <span className="text-[10px] font-medium text-slate-500 whitespace-nowrap">Protein (g)</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-[13px] font-bold text-slate-800">{consumed.fats}/{targets.fats}</span>
                            <span className="text-[10px] font-medium text-slate-500 whitespace-nowrap">Fat (g)</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SummaryCards;
