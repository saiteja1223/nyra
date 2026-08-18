import { useState } from "react";
import { User, Lock, Eye, EyeOff, Home } from "lucide-react";
import {useNavigate} from 'react-router-dom'
export default function AdminLogin() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const[userData,setUserData] = useState({
    name:"",
    password:""
  })
   const handleChange = (e) => {
    const { name, value } = e.target;

    setUserData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if(userData.name=="admin" && userData.password=="Nyra2026"){
     localStorage.setItem("isLoggedIn", "true");
     navigate('/adminhome')
       
    }
    console.log(userData)
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950">

      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1800&q=80"
          className="h-full w-full object-cover opacity-20"
          alt=""
        />
      </div>

      <div className= "absolute inset-0 bg-slate-950/80 backdrop-blur-sm"></div>

      <div className="relative w-full max-w-md rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-2xl backdrop-blur-xl">

        <div className="mb-8 flex flex-col items-center">

          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600 shadow-xl">
            <Home className="h-10 w-10 text-slate-900" />
          </div>

          <h1 className="mt-5 text-3xl font-bold text-white">
            Admin Login
          </h1>

          <p className="mt-2 text-center text-slate-400">
            Sign in to access the NYRA Homes dashboard
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Username
            </label>

            <div className="flex items-center rounded-xl border border-white/10 bg-slate-800 px-4">

              <User className="mr-3 h-5 w-5 text-yellow-400" />

              <input
                type="text"
                placeholder="Enter username"
                onChange={handleChange}
                  value={userData.name}
                  name='name'
                className="w-full bg-transparent py-4 text-white placeholder:text-slate-500 focus:outline-none"
              />
            </div>
          </div>

          <div>

            <label className="mb-2 block text-sm text-slate-300">
              Password
            </label>

            <div className="flex items-center rounded-xl border border-white/10 bg-slate-800 px-4">

              <Lock className="mr-3 h-5 w-5 text-yellow-400" />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                onChange={handleChange}
                  value={userData.password}
                  name='password'
                className="w-full bg-transparent py-4 text-white placeholder:text-slate-500 focus:outline-none"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="text-slate-400" />
                ) : (
                  <Eye className="text-slate-400" />
                )}
              </button>

            </div>

          </div>

          <button
            className="w-full rounded-xl bg-gradient-to-r from-yellow-400 to-yellow-600 py-4 font-semibold text-slate-900 transition hover:scale-[1.02]"
          >
            Login
          </button>

        </form>

        <p className="mt-8 text-center text-sm text-slate-500">
          NYRA Homes Admin Portal
        </p>

      </div>
    </div>
  );
}