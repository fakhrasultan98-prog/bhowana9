import React from 'react'

const page = () => {
  return (
    <div>
      <div className="min-h-screen bg-emerald-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-5xl grid md:grid-cols-2 gap-8">
        
        <div>
          <h2 className="text-3xl font-semibold mb-4">Add New Task</h2>
          <p className="mb-2">
            Add your tasks easily with a simple form.
          </p>
          <p className="mb-2">
            Write task title and short description.
          </p>
          <p>
            Stay organized and complete tasks on time.
          </p>
        </div>

        <img
          src="/adding.jpeg"
          alt="add task"
          className="w-72 rotate-[10deg] rounded-xl"
        />
      </div>
    </div>
    </div>
  )
}

export default page
