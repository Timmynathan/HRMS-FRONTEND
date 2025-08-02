import React from "react";
import { Link } from "react-router-dom";

const Login = () => {
  return (
    <div className="relative w-[1280px] h-[950px] bg-white font-montserrat">
      {/* Left Side Banner */}
      <div className="absolute top-0 left-0 w-[800px] h-full bg-[#1180DA]">
        <h1 className="absolute top-[280px] left-[121px] text-[48px] font-bold text-[#F5F5F5] leading-[48px]">
          Hello<br />247hr!👋🏽
        </h1>
        <p className="absolute top-[400px] left-[121px] w-[436px] text-[16px] text-white">
          Simplify hiring, payroll, and people management. Automate HR tasks and focus on what truly matters — growing your team and business!
        </p>
      </div>

      {/* Logo */}
      <Link to="/homepage">
        <div className="absolute top-[46px] left-[49px] text-[24px] font-bold cursor-pointer z-10">
          <span className="text-white">247</span>
          <span className="text-black">hr</span>
        </div>
      </Link>

      {/* Right Side Form */}
      <h2 className="absolute top-[164px] left-[1000px] text-[40px] font-bold text-black">Log in</h2>

      {/* Email */}
      <label className="absolute top-[239px] left-[1000px] text-[16px] text-black">Email</label>
      <input
        type="email"
        placeholder="Email"
        className="absolute top-[228px] left-[1000px] w-[314px] h-[44px] pl-4 placeholder-gray-500 border border-[#4D4545] rounded-[3px]"
      />

      {/* Password */}
      <label className="absolute top-[289px] left-[1000px] text-[16px] text-black">Password</label>
      <input
        type="password"
        placeholder="Password"
        className="absolute top-[278px] left-[1000px] w-[314px] h-[44px] pl-4 placeholder-gray-500 border border-[#4D4545] rounded-[3px]"
      />

      {/* Log in Button */}
      <button className="absolute top-[338px] left-[1000px] w-[314px] h-[52px] bg-[#1180DA] text-white rounded-[10px] text-[19px] font-bold">
        Log in
      </button>

      {/* Sign Up Redirect */}
      <p className="absolute top-[408px] left-[1000px] text-[14px] text-black">
        Don’t have an account?{" "}
        <Link to="/register" className="text-[#1180DA] underline">
          Sign up
        </Link>
      </p>
    </div>
  );
};

export default Login;