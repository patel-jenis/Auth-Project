import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../redux/slices/authSlice";
import { useNavigate } from "react-router-dom";

const Login = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { isLoading, user, error } = useSelector((state) => state.auth);

    const [formData, setFormData] = useState({ email: "", password: "" });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(loginUser(formData));
    };

    const handleForgotPassword = () => {
        navigate("/forgot-password");
    }

    useEffect(() => {
        if (user) {
            navigate("/");
        }
    }, [user]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#040406] relative overflow-hidden">
            <div className="absolute w-[600px] h-[600px] bg-cyan-500/30 blur-[140px] rounded-full top-[-120px] left-[-120px] animate-pulse" />
            <div className="absolute w-[500px] h-[500px] bg-purple-600/30 blur-[140px] rounded-full bottom-[-150px] right-[-120px] animate-pulse" />
            <div className="absolute w-[400px] h-[400px] bg-pink-500/30 blur-[120px] rounded-full top-[40%] left-[60%] animate-pulse" />

            <div className="relative z-10 w-full max-w-md p-[1px] rounded-2xl bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500">
                <div className="rounded-2xl bg-[#0b0b0f]/95 backdrop-blur-2xl border border-white/10 p-8">

                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-white tracking-tight bg-gradient-to-r from-cyan-300 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                            Welcome Back
                        </h2>
                        <p className="text-white/50 text-sm mt-1">
                            Login to continue 🚀
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="relative group">
                            <input
                                autoComplete="on"
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                placeholder="Email"
                                className="peer w-full px-4 pt-6 pb-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-transparent focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition"
                            />
                            <label className="absolute left-4 top-2 text-xs text-white/60 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-white/40 peer-focus:top-2 peer-focus:text-xs peer-focus:text-cyan-300">
                                Email
                            </label>
                        </div>

                        <div className="relative group">
                            <input
                                autoComplete="on"
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                placeholder="Password"
                                className="peer w-full px-4 pt-6 pb-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-transparent focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition"
                            />
                            <label className="absolute left-4 top-2 text-xs text-white/60 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-white/40 peer-focus:top-2 peer-focus:text-xs peer-focus:text-cyan-300">
                                Password
                            </label>
                        </div>

                        <div className="flex justify-end">
                            <span
                                onClick={handleForgotPassword}
                                className="text-sm text-cyan-300 cursor-pointer hover:underline"
                            >
                                Forgot Password?
                            </span>
                        </div>

                        {error && (
                            <p className="text-red-400 text-sm text-center">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 text-white font-semibold tracking-wide shadow-lg shadow-purple-500/40 hover:scale-[1.03] active:scale-[0.97] transition"
                        >
                            {isLoading ? "Logging in..." : "Login 🚀"}
                        </button>
                    </form>

                    <p className="text-center text-sm text-white/50 mt-6">
                        Don’t have an account?
                        <span
                            onClick={() => navigate("/signup")}
                            className="text-cyan-300 font-medium cursor-pointer hover:underline ms-1"
                        >
                            Sign Up
                        </span>
                    </p>

                </div>
            </div>
        </div>
    );
};

export default Login;