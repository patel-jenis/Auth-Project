import axios from "axios";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Signup = () => {
    const [register, setRegister] = useState({ name: "", email: "", password: "", role: "user" });

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { isLoading } = useSelector((state) => state.auth);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setRegister({ ...register, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        axios
            .post(
                "https://backend-auth-c86g.onrender.com/api/auth/register",
                register
            )
            .then((res) => {
                console.log(res.data);

                navigate("/login");
            })
            .catch((err) => {
                console.log(err);
            });
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#040406] relative overflow-hidden">
            <div className="absolute w-[600px] h-[600px] bg-cyan-500/30 blur-[140px] rounded-full top-[-120px] left-[-120px] animate-pulse" />
            <div className="absolute w-[500px] h-[500px] bg-purple-600/30 blur-[140px] rounded-full bottom-[-150px] right-[-120px] animate-pulse" />
            <div className="absolute w-[400px] h-[400px] bg-pink-500/30 blur-[120px] rounded-full top-[40%] left-[60%] animate-pulse" />

            <div className="relative z-10 w-full max-w-md p-[1px] rounded-2xl bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500">
                <div className="rounded-2xl bg-[#0b0b0f]/95 backdrop-blur-2xl border border-white/10 p-8">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-white tracking-tight bg-gradient-to-r from-cyan-300 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                            Create Account
                        </h2>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="relative group">
                            <input autoComplete="on"
                                type="text"
                                name="name"
                                value={register.name}
                                onChange={handleChange}
                                required
                                placeholder="Full Name"
                                className="peer w-full px-4 pt-6 pb-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-transparent focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition autofill:bg-transparent"
                            />
                            <label className="absolute left-4 top-2 text-xs text-white/60 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-white/40 peer-focus:top-2 peer-focus:text-xs peer-focus:text-cyan-300">
                                Full Name
                            </label>
                            <div className="pointer-events-none absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 bg-gradient-to-r from-cyan-400/10 via-purple-500/10 to-pink-500/10 blur-xl transition" />
                        </div>

                        <div className="relative group">
                            <input autoComplete="on"
                                type="email"
                                name="email"
                                value={register.email}
                                onChange={handleChange}
                                required
                                placeholder="Email"
                                className="peer w-full px-4 pt-6 pb-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-transparent focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition autofill:bg-transparent"
                            />
                            <label className="absolute left-4 top-2 text-xs text-white/60 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-white/40 peer-focus:top-2 peer-focus:text-xs peer-focus:text-cyan-300">
                                Email
                            </label>
                            <div className="pointer-events-none absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 bg-gradient-to-r from-cyan-400/10 via-purple-500/10 to-pink-500/10 blur-xl transition" />
                        </div>

                        <div className="relative group">
                            <input autoComplete="on"
                                type="password"
                                name="password"
                                value={register.password}
                                onChange={handleChange}
                                required
                                placeholder="Password"
                                className="peer w-full px-4 pt-6 pb-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-transparent focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition autofill:bg-transparent"
                            />
                            <label className="absolute left-4 top-2 text-xs text-white/60 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-white/40 peer-focus:top-2 peer-focus:text-xs peer-focus:text-cyan-300">
                                Password
                            </label>
                            <div className="pointer-events-none absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 bg-gradient-to-r from-cyan-400/10 via-purple-500/10 to-pink-500/10 blur-xl transition" />
                        </div>

                        <div className="relative group">
                            <select
                                name="role"
                                value={register.role}
                                onChange={handleChange}
                                className="w-full px-4 pt-5 pb-2 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent appearance-none transition"
                            >
                                <option value="user" className="bg-[#0b0b0f] text-white">User</option>
                                <option value="admin" className="bg-[#0b0b0f] text-white">Admin</option>
                            </select>
                            <label className="absolute left-4 top-2 text-xs text-white/60">
                                Select Role
                            </label>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/50">
                                ▼
                            </div>
                            <div className="pointer-events-none absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 bg-gradient-to-r from-cyan-400/10 via-purple-500/10 to-pink-500/10 blur-xl transition" />
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 text-white font-semibold"
                        >
                            {isLoading ? "Creating..." : "Sign Up 🚀"}
                        </button>
                    </form>

                    <p className="text-center text-sm text-white/50 mt-6">
                        Already have an account?
                        <span
                            onClick={() => navigate("/login")}
                            className="text-cyan-300 font-medium cursor-pointer hover:underline ms-1"
                        >
                            Login
                        </span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Signup;
