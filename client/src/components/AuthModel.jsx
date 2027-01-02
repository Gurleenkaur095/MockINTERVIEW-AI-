import React from 'react';
import {FaTimes} from 'react-icons/fa';
import Auth from '../pages/Auth.jsx';
import { useSelector } from 'react-redux';
import { useEffect } from 'react';

function AuthModel({onClose}) {
    const {userData} = useSelector((state)=>{return state.user});
    useEffect(()=>{
        if(userData){
            onClose() // call func onClose to close the modal when userData is available
        }   
    },[userData, onClose]);
  return (
    <div className='fixed inset-0 bg-black/10 bg-opacity-50 flex justify-center items-center z-[999] backdrop:blur-sm px-4'>
      <div className='relative w-full max-w-md'>
        <button onClick={onClose} className='absolute top-8 right-5 text-gray-800 hover:text-black text-xl'>
            <FaTimes size={18}/>
        </button>
        <Auth isModel={true} />
      </div>
    </div>
  )
}

export default AuthModel;
