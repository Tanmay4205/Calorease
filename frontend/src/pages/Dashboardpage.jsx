import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Header from "../components/Header";
import SummaryCards from "../components/SummaryCards";
import MealCard from "../components/MealCard";
import AddMealBar from "../components/AddMealBar";
import { Loader2 } from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  });
  const [summary, setSummary] = useState(null);
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [summaryRes, mealsRes] = await Promise.all([
        API.get(`/summary/today?date=${selectedDate}`),
        API.get(`/meals/getall?date=${selectedDate}`)
      ]);

      setSummary(summaryRes.data);
      setMeals(mealsRes.data.allmeals);
    } catch (err) {
      console.error("Error fetching dashboard data:", err);
      if (err.response?.status === 404 && err.response?.data?.message === "profile not found") {
        navigate("/setup-profile");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [selectedDate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-24">
      <Header selectedDate={selectedDate} onDateChange={setSelectedDate} />

      <main className="max-w-3xl mx-auto py-6">
        {summary && <SummaryCards summary={summary} />}

        <div className="mt-8">
          {meals.length > 0 ? (
            meals.map((meal) => (
              <MealCard key={meal.id} meal={meal} />
            ))
          ) : (
            <div className="text-center py-20 px-8">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🥣</span>
              </div>
              <p className="text-gray-500 font-medium">No meals logged yet for this day.</p>
              <p className="text-gray-400 text-sm mt-1">Try typing what you ate below!</p>
            </div>
          )}
        </div>
      </main>

      <AddMealBar refresh={fetchData} />
    </div>
  );
};

export default Dashboard;
