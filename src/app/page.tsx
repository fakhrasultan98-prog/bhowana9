import React from 'react'

const page = () => {
  return (
    <div>
      <div className="min-h-screen bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 p-6 text-white">
        
        <div>
          <h1 className="text-4xl font-bold mb-4">Daily Tasks Planner</h1>
          <p className="mb-2">
            Plan your daily tasks in a simple and organized way.
          </p>
          <p className="mb-2">
            This app helps you manage time and stay productive.
          </p>
          <p>
            A clean and beginner-friendly task planner design.
          </p>
        </div>

        <img
          src="/daily task.jpeg"
          alt="planner"
          className="w-80 rotate-[-8deg] rounded-xl shadow-xl"
        />
      </div>
    </div>
    </div>
  )
}

export default page
