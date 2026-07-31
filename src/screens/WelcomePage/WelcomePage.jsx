
import React from "react";
import { useNavigate } from "react-router-dom";




function WelcomePage() {

  const navigate = useNavigate();


  return(
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-50">
    
      <div className="max-w-xl w-full bg-white rounded-2xl shadow-xl p-8 text-center space-y-6 border border-gray-100">
        
        <span className="inline-block px-3 py-1 text-xl font-semibold tracking-wider text-primary uppercase bg-primary-light rounded-full">
          Techy Jaunt Group 5
        </span>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-neutral-900 tracking-tight">
          Welcome to Our Solution Creating Platform
        </h1>

        <p className="text-gray-600 text-base leading-relaxed">
          We are working on a solution platform for artisans to connect to unlimited members who need their skills and get paid awesomely with both users and artisans protected from any kind of risk.
        </p>

        <div className="pt-4">
          <button
            onClick={() => navigate('/signuploginpage')}
            className="w-full sm:w-auto px-6 py-3 bg-[#241585] hover:bg-[#111111] text-white font-medium rounded-xl shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
          >
            Get Started &rarr;
          </button>
        </div>

      </div>
    </div>
  );
}

export default WelcomePage;