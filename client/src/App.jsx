import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Auth from './pages/Auth'
import { useEffect } from 'react';
import axios from "axios";
import { useDispatch } from 'react-redux';
import { setUserData } from './redux/userSlice';

export const serverUrl = "http://localhost:8000"; // server URL for API requests

function App() {
  const dispatch = useDispatch();
  useEffect(()=>{
    const getUser = async () => {
      try{
        const result = await axios.get(serverUrl + "/api/user/current-user",
        {withCredentials: true})
        dispatch(setUserData(result.data)) // setting data from user into store
      }catch(error){
        console.log(error);
        dispatch(setUserData(null)); // in case of error set user data to null
      }
    }
    getUser(); // calling in useEffect
  }, [dispatch]);
  return (
    <Routes>
      <Route path="/" element = {<Home />} />
      <Route path="/auth" element = {<Auth />} />
    </Routes>
  )
}

export default App
