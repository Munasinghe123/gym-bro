"use client";
import React, { useState } from "react";
import Image from 'next/image';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGoogle } from "@fortawesome/free-brands-svg-icons";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    
    <div className="flex items-center justify-center  relative h-dvh overflow-hidden ">
      <div className='h-15 bg-black  z-10 w-full absolute top-0'></div>
      <Image
        src="/gymbro.jpg"
        alt="gym bro"
        fill
        className="object-cover -z-10 "
         style={{ objectPosition: "center -20%" }}
      />
       <div className="absolute inset-0 bg-black/50 -z-5" /> 
      <div className="z-20 relative w-[900px] h-[500px] rounded-2xl shadow-2xl overflow-hidden flex border border-white ">

        <Image src="/gym.jpg" alt="Gym background" layout="fill" objectFit="cover" style={{ zIndex: -1 }}
        />
        <div className="absolute inset-0 bg-black/80" />
        {/* Form Section*/}
        <div
          style={{
            transform: isLogin ? "translateX(0%) " : " translateX(100%)",
            transition: "transform 0.8s ease-in-out"
          }}
          className="absolute top-0 left-0 w-1/2 h-full flex items-center justify-center p-8 "
        >
          {isLogin ? (
            <div className="w-full max-w-sm">
              <h2 className="text-3xl font-bold mb-6 text-center text-white">Login</h2>
              <div className="space-y-4">

                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-3 placeholder-white border text-white border-gray-300 rounded-md focus:ring-2 hover:ring-red-500 focus:border-transparent outline-none"
                />

                <input
                  type="password"
                  placeholder="Password"
                  className="w-full px-4 py-3 placeholder-white border text-white border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
                />
                <button
                  className="flex w-full py-3 items-center justify-center gap-2 cursor-pointer bg-red-600 text-white rounded-md hover:bg-white hover:text-red-500  transition-colors font-medium"
                >
                  <FontAwesomeIcon icon={faGoogle} className="w-5 h-5" />
                  Login with google
                </button>

                <button
                  type="button"
                  className="w-full py-3 cursor-pointer bg-red-600 text-white rounded-md hover:bg-white hover:text-red-500  transition-colors font-medium"
                >

                  Login
                </button>
              </div>
            </div>
          ) : (


            < div className="w-full max-w-sm">
              <h2 className="text-3xl font-bold mb-6 text-center text-white">Register</h2>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full px-4 py-3 placeholder-white border text-white border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
                />
                <input
                  type="text"
                  placeholder="User Name"
                  className="w-full px-4 py-3 placeholder-white border border-gray-300 text-white rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-3 placeholder-white border border-gray-300 text-white rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
                />
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full px-4 py-3 placeholder-white border border-gray-300 text-white rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
                />
                <button
                  className="flex items-center justify-center gap-2 w-full py-3 cursor-pointer bg-red-600 text-white rounded-md hover:bg-white hover:text-red-600 transition-colors font-medium"
                >
                  <FontAwesomeIcon icon={faGoogle} className="w-5 h-5" />
                  Register with Google
                </button>
                <button
                  type="button"
                  className="w-full py-3 cursor-pointer bg-red-600 text-white rounded-md hover:bg-white hover:text-red-500  transition-colors font-medium"
                >
                  Register
                </button>
              </div>
            </div>

          )}
        </div>
        {/* Animated Panel */}
        <div
          style={{
            transform: isLogin ? "translateX(100%)" : "translateX(0%)",
            transition: "transform 0.8s ease-in-out, border-radius 0.8s ease-in-out",
            borderRadius: isLogin ? "150px 0 0 100px" : "0 150px 100px 0"
          }}

          className="absolute top-0 left-0  w-1/2 h-full bg-gradient-to-r from-red-600 to-black text-white rounded-md  font-medium flex flex-col items-center justify-center p-10"
        >

          {isLogin ? (
            <div className="flex flex-col">
              <h2 className="text-3xl font-bold mb-4 text-center">Hello Friend! </h2>
              <h2 className="text-3xl font-bold mb-4 text-center">You don't have an account?</h2>
              <p className="mb-6 text-center text-purple-100">
                Register with your personal details to use all site features
              </p>
              <button
                onClick={() => setIsLogin(false)}
                className="px-6 py-2 border-2 cursor-pointer border-white rounded-md hover:bg-white hover:text-red-700 transition-colors font-medium"
              >
                Register
              </button>
            </div>
          ) : (
            <>
              <h2 className="text-3xl font-bold mb-4">Welcome Back!</h2>
              <p className="mb-6 text-center text-purple-100">
                To keep connected with us please login with your info
              </p>
              <button
                onClick={() => setIsLogin(true)}
                className="px-6 py-2 w-full border-2 cursor-pointer border-white rounded-md hover:bg-white hover:text-red-700 transition-colors font-medium"
              >
                Login
              </button>
            </>
          )}
        </div>
      </div >
    </div >
  );
}