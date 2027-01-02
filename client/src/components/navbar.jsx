import React, { useState } from 'react'
import { motion } from "motion/react";
import { useDispatch, useSelector } from 'react-redux';
import { BsRobot, BsCoin } from 'react-icons/bs';
import { HiOutlineLogout } from 'react-icons/hi';
import { FaUserAstronaut } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { serverUrl } from '../App';
import { linkWithCredential } from 'firebase/auth';
import { setUserData } from '../redux/userSlice';
import axios from 'axios';
import AuthModel from './AuthModel';

function Navbar() {
  const { userData } = useSelector((state) => { return state.user });
  const [showCreditPopup, setShowCreditPopup] = useState(false);
  const [showUserPopup, setShowUserPopup] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [showAuthModel, setShowAuthModel] = useState(false);

  const handleLogout = async ()=>{
    try{
      await axios.get(serverUrl + "/api/auth/logout", {WithCredential: true})
      dispatch(setUserData(null))
      setShowCreditPopup(false)
      setShowUserPopup(false)
      navigate("/")
    }catch(error){
      console.log(error);
    }
  }
  return (
    <div className='bg-[#f3f3f3] flex justify-center px-4 pt-6'>
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className='w-full max-w-6xl flex justify-between items-center px-8 py-4 bg-white rounded-[24px] shadow-sm border border-gray-200 relative'>
        {/* left div */}
        <div className='flex items-center gap-3 cursor-pointer'>
          <div className='bg-black text-white p-2 rounded-lg'>
            <BsRobot size={18} />
          </div>
          <h1 className='font-semibold hidden md:block text-lg'>InterviewAI</h1>
        </div>

        {/* right div  */}
        <div className='flex items-center gap-6 relative'>
          {/* credits */}
          <div className='relative'>
            <button
              onClick={() => {
                if(!userData) {
                  setShowAuthModel(true)
                  return;
                }
                setShowCreditPopup(!showCreditPopup);
                setShowUserPopup(false)
              }}
              className='flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full text-md hover:bg-gray-200 transition'>
              <BsCoin size={20} />
              {userData?.credits || 0}
            </button>

            {showCreditPopup && (
              <div className='absolute right-[-50px] mt-3 w-64 bg-white shadow-xl border border-gray-200 rounded p-5 z-50'>
                <p className='text-sm text-gray-600 mb-4'> Need more credits to continue interviews?</p>
                <button onClick={() => navigate("/pricing")}
                  className='w-full bg-black text-white py-2 rounded-lg text-sm '>Buy more credits</button>
              </div>
            )}
          </div>

          {/* icons */}
          <div className='relative'>
            <button
              onClick={()=> {
                if(!userData) {
                  setShowAuthModel(true)
                  return;
                }
                setShowUserPopup(!showUserPopup);
                setShowCreditPopup(false);
              }}
              className='w-9 h-9 flex items-center justify-center bg-black text-white rounded-full text-md font-semibold'>
              {userData ? userData?.name.slice(0, 1).toUpperCase() : <FaUserAstronaut size={16} />}
            </button>

            {showUserPopup && (
              <div className='absolute right-0 mt-3 w-48 bg-white shadow-xl border border-gray-200 rounded-xl p-4 z-50'>
                <p className='text-md text-blue-500 font-medium mb-1'> {userData?.name}</p>
                <button onClick={()=> navigate("/history")}
                className='w-full text-left text-sm py-2 hover:text-black text-gray-600'>Interview History</button>

                <button onClick={handleLogout}
                className='w-full text-left text-sm py-2 flex items-center gap-2 text-red-500'>
                  <HiOutlineLogout size={16}/> Logout
                </button>
              </div>
            )}
          </div>

        </div>
      </motion.div>

      {showAuthModel && <AuthModel onClose={()=> setShowAuthModel(false)}/>}
    </div>
  )
}

export default Navbar;