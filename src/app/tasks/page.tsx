import React from 'react'

const page = () => {
  return (
    <div>
      <div className="min-h-screen bg-slate-100 p-8">
      <h2 className="text-3xl font-bold text-center mb-10">
        Today’s Tasks
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
        <img
          src="/task.jpeg"
          alt="tasks"
          className="w-80 rotate-[-12deg]"
        />

        <div>
          <p className="mb-2">
            View all your daily tasks in one place.
          </p>
          <p className="mb-2">
            Tasks are shown in a clean and readable format.
          </p>
          <p>
            This helps you stay focused throughout the day.
          </p>
        </div>
      </div>
    </div>
    </div>
  )
}

export default page
