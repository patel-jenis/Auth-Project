import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../redux/slices/authSlice";

const Dashboard = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { user } = useSelector(state => state.auth);

    const token = localStorage.getItem("token");

    const [openMenu, setOpenMenu] = useState(false);

    const handleLogOut = () => {
        dispatch(logout());
    };

    const handleChangePassword = () => {
        navigate("/change-password");
    };

    const isAdmin = user?.role === "admin";

    useEffect(() => {
        if (!token) {
            navigate("/login");
        }

    }, [token]);

    return (
        <div className="min-h-screen bg-[#040406] text-white flex relative overflow-hidden">

            <div className="absolute w-[600px] h-[600px] bg-cyan-500/20 blur-[140px] rounded-full top-[-120px] left-[-120px] animate-pulse" />
            <div className="absolute w-[500px] h-[500px] bg-purple-600/20 blur-[140px] rounded-full bottom-[-150px] right-[-120px] animate-pulse" />

            <div className="w-64 bg-[#0b0b0f]/90 border-r border-white/10 backdrop-blur-xl p-6 z-10">
                <h2 className="text-xl font-bold mb-8 bg-gradient-to-r from-cyan-300 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    {isAdmin ? "Admin Panel" : "User Panel"}
                </h2>

                <ul className="space-y-4 text-sm">
                    <li className="hover:text-cyan-300 cursor-pointer">Dashboard</li>

                    {isAdmin ? (
                        <>
                            <li className="hover:text-cyan-300 cursor-pointer">Manage Users</li>
                            <li className="hover:text-cyan-300 cursor-pointer">All Projects</li>
                            <li className="hover:text-cyan-300 cursor-pointer">Reports</li>
                            <li className="hover:text-cyan-300 cursor-pointer">Settings</li>
                        </>
                    ) : (
                        <>
                            <li className="hover:text-cyan-300 cursor-pointer">My Projects</li>
                            <li className="hover:text-cyan-300 cursor-pointer">My Tasks</li>
                            <li className="hover:text-cyan-300 cursor-pointer">Profile</li>
                        </>
                    )}
                </ul>
            </div>

            <div className="flex-1 flex flex-col">
                <div className="flex justify-between items-center px-8 py-4 border-b border-white/10 backdrop-blur-xl bg-white/5 z-10">
                    <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-300 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                        {isAdmin ? "Admin Dashboard" : "Dashboard"}
                    </h1>

                    <div className="flex gap-5 items-center">
                        <div className="flex items-center gap-3">
                            <span className="text-sm text-white/60">
                                Welcome, {user?.name || "User"}
                            </span>

                            <div
                                onClick={() => setOpenMenu(!openMenu)}
                                className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center font-bold cursor-pointer"
                            >
                                {user?.name?.charAt(0).toUpperCase() || "U"}
                            </div>
                        </div>
                    </div>
                </div>

                {openMenu && (
                    <div className="fixed top-20 right-8 w-48 bg-[#0b0b0f] border border-white/10 rounded-xl shadow-2xl backdrop-blur-xl p-2 z-[9999]">
                        <button
                            onClick={handleChangePassword}
                            className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/10 text-sm"
                        >
                            Change Password
                        </button>

                        <button
                            onClick={handleLogOut}
                            className="w-full text-left px-3 py-2 rounded-lg hover:bg-red-500/20 text-sm"
                        >
                            Logout
                        </button>
                    </div>
                )}

                <div className="relative z-10 p-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                        <div className="rounded-2xl bg-gradient-to-br from-cyan-500/20 to-transparent border border-cyan-400/20 p-6 backdrop-blur-xl">
                            <h4 className="text-white/60 text-sm">
                                {isAdmin ? "Total Users" : "My Projects"}
                            </h4>
                            <h2 className="text-3xl font-bold mt-2 text-cyan-300">
                                {isAdmin ? "120" : "12"}
                            </h2>
                        </div>

                        <div className="rounded-2xl bg-gradient-to-br from-purple-500/20 to-transparent border border-purple-400/20 p-6 backdrop-blur-xl">
                            <h4 className="text-white/60 text-sm">
                                {isAdmin ? "Total Revenue" : "Active Tasks"}
                            </h4>
                            <h2 className="text-3xl font-bold mt-2 text-purple-300">
                                {isAdmin ? "₹50K" : "8"}
                            </h2>
                        </div>

                        <div className="rounded-2xl bg-gradient-to-br from-pink-500/20 to-transparent border border-pink-400/20 p-6 backdrop-blur-xl">
                            <h4 className="text-white/60 text-sm">
                                {isAdmin ? "Reports Generated" : "Completed"}
                            </h4>
                            <h2 className="text-3xl font-bold mt-2 text-pink-300">
                                {isAdmin ? "32" : "24"}
                            </h2>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;