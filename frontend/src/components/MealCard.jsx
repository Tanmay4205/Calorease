import { Edit3, MoreVertical } from "lucide-react";

const MealCard = ({ meal }) => {
    const { name, calories, protein, carbs, fats, date } = meal;

    // Example portions/details based on design
    // In a real app, these might come from the backend or AI parsing
    const time = new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });

    const ProgressBar = ({ label, value, color, percentage }) => (
        <div className="flex-1">
            <div className="flex justify-between items-baseline mb-1">
                <span className="text-[11px] font-medium text-slate-400 capitalize">{label}</span>
            </div>
            <div className="text-sm font-bold text-slate-800 mb-2">{value}{label === 'calories' ? '' : 'g'}</div>
            <div className="h-1 bg-blue-50 rounded-full overflow-hidden">
                <div
                    className={`h-full ${color} rounded-full transition-all duration-500`}
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                ></div>
            </div>
            <div className="text-[10px] font-bold text-slate-400 mt-1">{percentage}%</div>
        </div>
    );

    return (
        <div className="bg-white rounded-[24px] p-5 shadow-sm border border-gray-100 mb-3 mx-4">
            <div className="mb-4">
                <p className="text-[11px] font-medium text-slate-300 uppercase tracking-wide mb-1 transition-colors hover:text-slate-400 cursor-default">
                    {name.split(',')[0]}
                </p>
                <h3 className="text-base font-semibold text-slate-800">
                    {name}
                </h3>
            </div>

            <div className="flex gap-4 mb-4">
                <ProgressBar label="calories" value={calories} color="bg-blue-300" percentage={Math.round((calories / 2000) * 100)} />
                <ProgressBar label="carbs" value={carbs} color="bg-blue-300" percentage={Math.round((carbs / 250) * 100)} />
                <ProgressBar label="protein" value={protein} color="bg-blue-300" percentage={Math.round((protein / 150) * 100)} />
                <ProgressBar label="fat" value={fats} color="bg-blue-300" percentage={Math.round((fats / 70) * 100)} />
            </div>

            <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
                <span className="text-[11px] font-medium text-slate-400">{time}</span>
                <div className="flex items-center gap-3">
                    <Edit3 className="w-4 h-4 text-slate-400 hover:text-indigo-500 cursor-pointer transition-colors" />
                    <MoreVertical className="w-4 h-4 text-slate-400 hover:text-slate-600 cursor-pointer transition-colors" />
                </div>
            </div>
        </div>
    );
};

export default MealCard;
