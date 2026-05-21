import React, { useEffect } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Signup from './components/Signup'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import ChangePassword from './components/ChangePassword'
import ForgotPassword from './components/ForgotPassword'
import { useDispatch } from 'react-redux'
import { existingLogin } from './redux/slices/authSlice'


const App = () => {
    
    const dispatch = useDispatch();
    
    useEffect(() => {
        dispatch(existingLogin());
    }, [])

    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<Dashboard />} />
                <Route path='/signup' element={<Signup />} />
                <Route path='/login' element={<Login />} />
                <Route path='/change-password' element={<ChangePassword />} />
                <Route path='/forgot-password' element={<ForgotPassword />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App