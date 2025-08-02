import React from "react";
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div className="relative w-[1280px] h-[832px] bg-white mx-auto">
      {/* Logo */}
      <div className="absolute left-[49px] top-[46px] font-bold text-[24px] leading-[29px] font-montserrat">
        <span className="text-[#1180DA]">247</span><span className="text-black">hr</span>
      </div>

      {/* Navigation Links */}
      <nav className="absolute top-[46px] flex gap-10 left-[474px] text-black text-[16px] font-montserrat">
        <span className="font-normal">Features</span>
        <span className="font-normal">Pricing</span>
        <span className="font-normal">About Us</span>
      </nav>

      {/* Customer Login */}
      <div className="absolute left-[1005px] top-[46px] text-[16px] font-montserrat">
        <Link to="/login" className="text-black hover:underline">
          Customer Login
        </Link>
      </div>

      {/* Sign Up Button */}
      <div className="absolute left-[1156px] top-[45px]">
        <Link to="/register">
          <button className="w-[76px] h-[22px] bg-black text-white text-[12px] rounded-[7px] font-montserrat">
            Sign Up
          </button>
        </Link>
      </div>

      {/* Headline */}
      <div className="absolute top-[291px] left-1/2 transform -translate-x-[50%] w-[742px] text-center text-black font-montserrat text-[32px] leading-[39px]">
        Powerful HR Tools Built Around Your Business.
      </div>

      {/* Subheading */}
      <div className="absolute top-[348px] left-1/2 transform -translate-x-[50%] w-[656px] text-center font-bold font-montserrat text-[40px] leading-[49px]">
        Streamline Operations with Our <span className="text-[#1180DA]">All-in-One Solution</span>
      </div>

      {/* Create Account Button */}
      <div className="absolute left-[545px] top-[464px]">
        <Link to="/register">
          <button className="w-[158px] h-[42px] bg-black text-white text-[18px] rounded-[10px] font-montserrat">
            Create account
          </button>
        </Link>
      </div>

      {/* Trial Info */}
      <div className="absolute top-[524px] left-1/2 transform -translate-x-[50%] w-[310px] text-center text-black text-[15px] leading-[18px] font-montserrat">
        30 day free trial | No credit card required
      </div>
    </div>
  );
};

export default HomePage;