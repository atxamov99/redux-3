import React from 'react'
import MoodHistory from './components/MoodHistory'
import MoodPicker from './components/MoodPicker'

const App = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-100 via-purple-100 to-pink-100 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-5xl font-bold text-center text-purple-800 mb-12">😊 Mood Tracker</h1>
        
        <div className="space-y-8">
          <MoodHistory />
          <MoodPicker />
        </div>
      </div>
    </div>
  )
}

export default App