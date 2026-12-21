import React from 'react'
import { BsRobot } from "react-icons/bs";

function Auth() {
  return (
    <div className='flex justify-center items-center w-full min-h-screen px-4 py-20 bg-[#fsf3f3]'>
      <div className='w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 border border-gray-200'>
        <div className='flex items-center justify-center gap-3 mb-6'>
          <div className='bg-black text-white p-2 rounded-lg'>
            <BsRobot size={20} />
          </div>
          <h2 className='font-semibold text-lg'>InterviewAI</h2>
        </div>
      </div>
    </div>
  )
}

export default Auth
