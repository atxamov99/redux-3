import { useDispatch, useSelector } from "react-redux";
import { setMood } from "../features/MoodSlice";

const emojis = ["😄", "😊", "😐", "😢", "😡"];

export default function MoodPicker() {
  const dispatch = useDispatch();
  const current = useSelector((state) => state.mood.mood);
  return (
    <div className="text-center mt-8 mb-8">
      <h2 className="text-3xl font-bold text-blue-600 mb-6">Hozirgi nastreniya: {current}</h2>

      <div className="flex justify-center gap-6 flex-wrap">
        {emojis.map((m) => (
          <button 
            key={m} 
            onClick={() => dispatch(setMood(m))} 
            className={`text-5xl p-3 cursor-pointer rounded-lg transition-all transform hover:scale-110 ${
              current === m 
                ? 'bg-blue-200 shadow-lg scale-110' 
                : 'bg-white hover:bg-gray-100 shadow'
            }`}
          >
            {m}
          </button>
        ))}
      </div>
    </div>
  )
}