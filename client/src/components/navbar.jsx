import React from 'react'
import { motion } from "motion/react";
import { useSelector } from 'react-redux';

function Navbar() {
    const {userData} = useSelector((state) => { return state.user});
  return (
    <div className='bg-[#f3f3f3] flex justify-center px-4 pt-6'>
      <motion.div 
      initial = {{opacity: 0, y:-40}}
      animate = {{opacity: 1, y:0}}
      transition= {{duration: 0.3}}
      className='w-full max-w-6xl flex justify-between items-center px-8 py-4 bg-white rounded-24px shadow-sm border border-gray-200 relative'>
      </motion.div>
    </div>
  )
}

export default Navbar;
