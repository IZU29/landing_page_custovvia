import { useState } from 'react'

import './App.css'

const AdvertBox =  () => {
  // my-12
  return(
    <div className=" lg:px-12 flex my-6 justify-center">
      <div className="bg-[#111111] w-[80%] rounded-full p-1">
        <p className="text-white text-center">Be among the first to see Custovvia in action, talk to sales today!</p>
      </div>
    </div>
  )
}

const NavBar = () => {
  return (
    <div className="flex lg:px-16 my-8 justify-between ">
      <div className="w-[80%] flex items-center ">
        <img src="custovvia_logo.svg" alt="" className="" />
        <p className="font-bold">Custovvia</p>
      </div>
      <div className="w-[20%] flex justify-between">
        <button className="text-[#0040C1]">Talk to sales</button>
        <button className="bg-[#155EEF] text-white py-2 px-6 rounded-md">Log in</button>
      </div>
    </div>
  )
}
const FirstContainer = () => {
  return(
    <div className="lg:px-16 my-8 w-[50%]">
    <h1 className="text-4xl my-4 font-semibold">Turn Customer Data Into Lasting Customer Relationships</h1>
    <p className=" my-4">Custovvia helps customer success teams monitor customer health, identify churn risks, automate engagement, and build stronger customer relationships from a single platform.</p>
    <div className="flex my-4 w-[40%] justify-between">
        <button className="bg-[#155EEF] text-white py-2 px-6 rounded-md">Log in</button>
        <button className="text-[#0040C1]">Talk to sales</button>
      </div>
    </div>
  )
}
export default function App() {
  return (
<div className="">
  <AdvertBox />
  <NavBar />
  <FirstContainer />
</div>
    
  )
}