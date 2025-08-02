import React from "react";
import { Link } from "react-router-dom";

const Register = () => {
  return (
    <div className="relative w-[1280px] h-[1050px] bg-white font-montserrat">
      {/* Left Banner */}
      <div className="absolute top-0 left-0 w-[800px] h-full bg-[#1180DA]">
        <h1 className="absolute top-[320px] left-[121px] text-[48px] font-bold text-[#F5F5F5] leading-[48px]">
          Welcome<br />to 247hr!
        </h1>
        <p className="absolute top-[440px] left-[121px] w-[436px] text-[16px] text-white">
          Create an account to get started with seamless HR management.
        </p>
      </div>

      {/* Logo */}
      <Link to="/homepage">
        <div className="absolute top-[46px] left-[49px] text-[24px] font-bold cursor-pointer z-10">
          <span className="text-white">247</span>
          <span className="text-black">hr</span>
        </div>
      </Link>

      {/* Right Form Panel (matches login alignment) */}
      <h2 className="absolute top-[144px] left-[1000px] text-[40px] font-bold text-black">Sign Up</h2>

      {/* Full Name */}
      <label className="absolute top-[219px] left-[1000px] text-[16px] text-black">Full Name</label>
      <input
        type="text"
        placeholder="Full Name"
        className="absolute top-[208px] left-[1000px] w-[314px] h-[44px] pl-4 placeholder-gray-500 border border-[#4D4545] rounded-[3px]"
      />

      {/* Date of Birth */}
      <label className="absolute top-[269px] left-[1000px] text-[16px] text-black">Date of Birth</label>
      <input
        type="date"
        className="absolute top-[258px] left-[1000px] w-[314px] h-[44px] pl-4 text-gray-500 border border-[#4D4545] rounded-[3px]"
      />

      {/* Gender */}
      <label className="absolute top-[319px] left-[1000px] text-[16px] text-black">Gender</label>
      <select className="absolute top-[308px] left-[1000px] w-[314px] h-[44px] pl-4 text-gray-500 border border-[#4D4545] rounded-[3px]">
        <option value="">Select Gender</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
        <option value="other">Other</option>
      </select>

      {/* Email */}
      <label className="absolute top-[369px] left-[1000px] text-[16px] text-black">Email</label>
      <input
        type="email"
        placeholder="Email"
        className="absolute top-[358px] left-[1000px] w-[314px] h-[44px] pl-4 placeholder-gray-500 border border-[#4D4545] rounded-[3px]"
      />

      {/* Phone */}
      <label className="absolute top-[419px] left-[1000px] text-[16px] text-black">Phone Number</label>
      <input
        type="tel"
        placeholder="Phone Number"
        className="absolute top-[408px] left-[1000px] w-[314px] h-[44px] pl-4 placeholder-gray-500 border border-[#4D4545] rounded-[3px]"
      />

      {/* Department */}
      <label className="absolute top-[469px] left-[1000px] text-[16px] text-black">Department / Unit</label>
      <select className="absolute top-[458px] left-[1000px] w-[314px] h-[44px] pl-4 text-gray-500 border border-[#4D4545] rounded-[3px]">
        <option value="">Select Department</option>
        <option value="hr">Human Resources</option>
        <option value="finance">Finance</option>
        <option value="it">IT</option>
        <option value="operations">Operations</option>
      </select>

      {/* Role */}
      <label className="absolute top-[519px] left-[1000px] text-[16px] text-black">Role</label>
      <select className="absolute top-[508px] left-[1000px] w-[314px] h-[44px] pl-4 text-gray-500 border border-[#4D4545] rounded-[3px]">
        <option value="">Select Role</option>
        <option value="staff">Staff</option>
        <option value="supervisor">Supervisor</option>
        <option value="admin">Admin</option>
      </select>

      {/* Info */}
      <p className="absolute top-[562px] left-[1000px] text-sm text-[#1180DA]">
        A system-generated password will be emailed to you.
      </p>

      {/* Button */}
      <button className="absolute top-[610px] left-[1000px] w-[314px] h-[52px] bg-[#1180DA] text-white rounded-[10px] text-[19px] font-bold">
        Sign Up
      </button>

      {/* Login Redirect */}
      <div className="absolute top-[670px] left-[1000px] text-[14px] text-black">
        Already have an account?{" "}
        <Link to="/login" className="text-[#1180DA] underline">
          Login
        </Link>
      </div>
    </div>
  );
};

export default Register;