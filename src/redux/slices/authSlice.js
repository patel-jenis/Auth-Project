import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const loginUser = createAsyncThunk(
    "auth/loginUser",
    async (userData, { rejectWithValue }) => {
        try {
            const res = await axios.post(
                "https://backend-auth-gdiz.onrender.com/api/auth/login",
                userData
            );
            return res.data;
        } catch (err) {
            return rejectWithValue("Invalid email or password");
        }
    }
);

export const changePassword = createAsyncThunk(
    "auth/changePassword",
    async (userData) => {
        const res = await axios.put(
            "https://backend-auth-gdiz.onrender.com/api/auth/change-password",
            userData,
            {
                headers: {
                    Authorization: `Bearer ${userData.token}`
                }
            }
        );

        return res.data;
    }
);

export const forgotPassword = createAsyncThunk(
    "auth/forgotPassword",
    async (userData) => {
        const res = await axios.post(
            "https://backend-auth-gdiz.onrender.com/api/auth/forgot-password",
            userData
        );

        console.log(res);
        return res.data;

    }
);

export const resetPassword = createAsyncThunk(
    "auth/resetPassword",
    async (userData) => {
        const res = await axios.post(
            "https://backend-auth-gdiz.onrender.com/api/auth/reset-password",
            userData
        );

        console.log(res);
        return res.data;
    }
);

export const existingLogin = createAsyncThunk(
    "auth/existingLogin",
    async () => {
        const res = await axios.get(
            "https://backend-auth-gdiz.onrender.com/api/user",
            {
                headers: {
                    Authorization: `Bearer ${JSON.parse(localStorage.getItem("token"))}`
                }
            }
        );

        return res.data;
    }
);

const initialState = {
    isLoading: false,
    isRegister: false,
    user: null,
    error: null,
    emailVerify: false,
    forgotError: null,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        logout: (state) => {
            state.user = null;
            localStorage.removeItem("token");
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(loginUser.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.isLoading = false;
                state.user = action.payload;
                state.error = null;

                localStorage.setItem("token", JSON.stringify(action.payload.token));
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
            .addCase(forgotPassword.fulfilled, (state) => {
                state.emailVerify = true;   
                state.forgotError = null;
            })
            .addCase(forgotPassword.rejected, (state) => {
                state.forgotError = "Email Not Found...";
                state.emailVerify= false;
            })
            .addCase(resetPassword.fulfilled, (state) => {
                state.forgotError = null;
                state.emailVerify= false;
            })
            .addCase(resetPassword.rejected, (state) => {
                state.forgotError = "Otp Not Match...";
            })
            .addCase(existingLogin.fulfilled, (state, action) => {
                let obj = {
                    id: action.payload.user.id,
                    token: JSON.parse(localStorage.getItem("token")),
                    role: action.payload.user.role
                }

                state.user = obj;
            })
    },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;