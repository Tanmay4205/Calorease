import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { Loader2, ArrowRight } from "lucide-react";

export default function SetupProfile() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    height: "",
    weight: "",
    targetWeight: "",
    age: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Convert strings to numbers as expected by the backend
    const payload = {
      height: Number(formData.height),
      weight: Number(formData.weight),
      targetWeight: Number(formData.targetWeight),
      age: Number(formData.age),
    };

    try {
      await API.post("/profile/setup", payload);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Profile setup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="bg-white shadow-xl shadow-gray-200/50 rounded-[32px] p-10 w-full max-w-md border border-gray-100">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-4 ring-1 ring-blue-100">
            <span className="text-3xl">🎯</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 text-center">Set Your Goals</h2>
          <p className="text-gray-500 mt-2 text-center text-sm">
            We use AI to calculate your optimal daily calorie and macro targets.
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-2xl mb-6 text-sm flex items-center gap-2">
            <span className="shrink-0">⚠️</span>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">Age</label>
              <input
                type="number"
                name="age"
                required
                placeholder="Years"
                onChange={handleChange}
                className="w-full p-4 rounded-2xl bg-gray-50 border border-transparent focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all text-gray-800"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">Height</label>
              <input
                type="number"
                name="height"
                required
                placeholder="cm"
                onChange={handleChange}
                className="w-full p-4 rounded-2xl bg-gray-50 border border-transparent focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all text-gray-800"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">Current Weight</label>
              <input
                type="number"
                name="weight"
                step="0.1"
                required
                placeholder="kg"
                onChange={handleChange}
                className="w-full p-4 rounded-2xl bg-gray-50 border border-transparent focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all text-gray-800"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">Target Weight</label>
              <input
                type="number"
                name="targetWeight"
                step="0.1"
                required
                placeholder="kg"
                onChange={handleChange}
                className="w-full p-4 rounded-2xl bg-gray-50 border border-transparent focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all text-gray-800"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 bg-slate-900 text-white font-bold py-4 rounded-2xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10 active:scale-[0.98] disabled:opacity-70 flex items-center justify-center gap-2"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                Generate Plan
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
