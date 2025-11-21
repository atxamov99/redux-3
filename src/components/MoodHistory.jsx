import { useSelector, useDispatch } from "react-redux";
import { clearWeek } from "../features/MoodSlice";

export default function MoodHistory() {
  const week = useSelector(state => state.mood.week);
  const dispatch = useDispatch();

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-purple-600 mb-4">Haftalik kayfiyat</h2>

      {week.length === 0 && <p className="text-gray-500 text-center py-4">Hali hech qanday tarix yo'q.</p>}

      <ul className="space-y-2 mb-6">
        {week.slice().reverse().map((item, i) => {
          const parts = item.date.split("-");
          const formatted = `${parts[2]}.${parts[1]}`;

          return (
            <li key={i} className="flex justify-between items-center bg-linear-to-r from-purple-50 to-blue-50 p-3 rounded-lg hover:shadow-md transition">
              <span className="font-semibold text-gray-600">{formatted}</span>
              <span className="text-2xl">{item.mood}</span>
            </li>
          );
        })}
      </ul>

      <button 
        onClick={() => dispatch(clearWeek())} 
        className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition-colors">
        Hammasini tozalash
      </button>
    </div>
  );
}