import React from 'react'
import { BsRobot } from "react-icons/bs";
import { HiMiniSparkles } from "react-icons/hi2";
import { motion } from "motion/react";
import { FcGoogle } from "react-icons/fc";
import { auth, provider } from '../utils/firebase';
import { signInWithPopup } from 'firebase/auth';
import axios from 'axios';
import { serverUrl } from '../App';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setUserData } from '../redux/userSlice';

function Auth({isModel = false}) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleGoogleSignIn = async () => {
    try {
      const response = await signInWithPopup(auth, provider);
      let User = response.user;
      let name = User.displayName;
      let email = User.email;
      const result = await axios.post(serverUrl + "/api/auth/google", { name, email }, { withCredentials: true });
      console.log(result.data);
      // Store authenticated user data in Redux
      dispatch(setUserData(result.data.user));

      // Navigate to Home after successful login
      // navigate("/");

    } catch (error) {
      console.error("Error signing in with Google:", error);
      dispatch(setUserData(null));

    }

  };
  return (
    <div className={`w-full
    ${isModel ? "py-4" : "flex justify-center items-center min-h-screen px-4 py-20 bg-[#f3f3f3]"}`}>
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.05 }}
        className={`w-full 
        ${isModel} ? "max-w-md p-8 border rounded-3xl" : "max-w-lg rounded-4xl p-12"}
        border border-gray-200 bg-white shadow-2xl`}>

        <div className='flex items-center justify-center gap-3 mb-6'>
          <div className='bg-black text-white p-2 rounded-lg'>
            <BsRobot size={20} />
          </div>
          <h2 className='font-semibold text-lg'>InterviewAI</h2>
        </div>

        {/* leading-snug is a Tailwind CSS utility class that sets a slightly tighter line height on text. */}
        <h1 className='text-center text-2xl md:text-3xl font-semibold leading-snug mb-4'>
          Continue with {"  "}
          <span className='bg-teal-100 text-teal-600 px-3 py-1 rounded-full inline-flex items-center gap-2'>
            <HiMiniSparkles size={18} />
            AI Smart Interview
          </span>
        </h1>
        <p className='text-center text-gray-500 text-sm md:text-base leading-relaxed mb-8'>
          Sign in to practice smarter with AI mock interviews, track every step of your progress, and unlock peak interview performance. </p>

        <motion.button
          onClick={handleGoogleSignIn}
          whileHover={{ opacity: 0.9, scale: 1.03 }}
          whileTap={{ opacity: 1, scale: 0.95 }}
          className='w-full bg-black text-white py-3 rounded-full gap-3 shadow-md flex items-center justify-center'
        >
          <FcGoogle size={20} />
          Continue with Google
        </motion.button>
      </motion.div>
    </div>
  )
}

export default Auth;
