import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { forgotPassword, resetPassword } from "../redux/slices/authSlice";

const ForgotPassword = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { emailVerify, forgotError } = useSelector((state) => state.auth);

    const [formData, setFormData] = useState({
        email: "",
        otp: "",
        newPassword: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === "otp") {
            if (value.length > 4) return;
        }

        setFormData({ ...formData, [name]: value });
    };

    const handleVerify = () => {

        if (!formData.email) {
            alert("Please enter your email");
            return;
        }

        dispatch(forgotPassword({ email: formData.email }));
    };

    const handleResetPassword = async (e) => {
        e.preventDefault();

        if (!formData.email || !formData.otp || !formData.newPassword) {
            alert("Please fill all fields");
            return;
        }

        if (formData.otp.length !== 4) {
            alert("OTP must be 4 digits");
            return;
        }

        const res = await dispatch(resetPassword(formData));
        console.log(formData);

        if (res.meta.requestStatus === "fulfilled") {
            navigate("/login");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#040406] relative overflow-hidden">

            {/* Background Glow */}
            <div className="absolute w-[600px] h-[600px] bg-cyan-500/30 blur-[140px] rounded-full top-[-120px] left-[-120px] animate-pulse" />
            <div className="absolute w-[500px] h-[500px] bg-purple-600/30 blur-[140px] rounded-full bottom-[-150px] right-[-120px] animate-pulse" />
            <div className="absolute w-[400px] h-[400px] bg-pink-500/30 blur-[120px] rounded-full top-[40%] left-[60%] animate-pulse" />

            <div className="relative z-10 w-full max-w-md p-[1px] rounded-2xl bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500">

                <div className="rounded-2xl bg-[#0b0b0f]/95 backdrop-blur-2xl border border-white/10 p-8">

                    {/* Title */}
                    <div className="text-center mb-8">

                        <h2 className="text-3xl font-bold text-white tracking-tight bg-gradient-to-r from-cyan-300 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                            Forgot Password
                        </h2>

                        <p className="text-white/50 text-sm mt-1">
                            Reset your password 🔐
                        </p>

                    </div>

                    {/* Form */}
                    <form onSubmit={handleResetPassword} className="space-y-5">

                        {/* Email */}
                        <div className="relative group">

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                disabled={emailVerify}
                                placeholder="Email"
                                className="peer w-full px-4 pt-6 pb-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-transparent focus:outline-none focus:ring-2 focus:ring-cyan-400 transition disabled:opacity-50 disabled:cursor-not-allowed"
                            />

                            <label className="absolute left-4 top-2 text-xs text-white/60 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-cyan-300">
                                Verify Your Email
                            </label>

                        </div>

                        {/* OTP */}
                        <div className="relative group">

                            <input
                                type="number"
                                name="otp"
                                value={formData.otp}
                                onChange={handleChange}
                                required
                                disabled={!emailVerify}
                                placeholder="OTP"
                                className="peer w-full px-4 pt-6 pb-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-transparent focus:outline-none focus:ring-2 focus:ring-cyan-400 transition disabled:opacity-50 disabled:cursor-not-allowed"
                            />

                            <label className="absolute left-4 top-2 text-xs text-white/60 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-cyan-300">
                                Enter 4 Digit OTP
                            </label>

                        </div>

                        {/* New Password */}
                        <div className="relative group">

                            <input
                                type="password"
                                name="newPassword"
                                value={formData.newPassword}
                                onChange={handleChange}
                                required
                                disabled={!emailVerify}
                                placeholder="New Password"
                                className="peer w-full px-4 pt-6 pb-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-transparent focus:outline-none focus:ring-2 focus:ring-cyan-400 transition disabled:opacity-50 disabled:cursor-not-allowed"
                            />

                            <label className="absolute left-4 top-2 text-xs text-white/60 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-cyan-300">
                                New Password
                            </label>

                        </div>

                        {forgotError && (
                            <div className="w-full rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3">
                                <p className="text-sm text-red-400 text-center font-medium">
                                    {forgotError}
                                </p>
                            </div>
                        )}

                        {/* Buttons */}
                        <div className="flex gap-4">

                            <button
                                type="button"
                                onClick={handleVerify}
                                disabled={emailVerify}
                                className="w-1/2 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-semibold hover:bg-white/10 transition disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Verify Email
                            </button>

                            <button
                                type="submit"
                                disabled={!emailVerify}
                                className="w-1/2 py-3 rounded-xl bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 text-white font-semibold tracking-wide shadow-lg shadow-purple-500/40 hover:scale-[1.03] active:scale-[0.97] transition disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed"
                            >
                                Reset Password
                            </button>

                        </div>

                    </form>

                    {/* Back to Login */}
                    <p className="text-center text-sm text-white/50 mt-6">

                        Back to Login?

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

export default ForgotPassword;