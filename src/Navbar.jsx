import React from "react";
import { useAuthStore } from "./LoggedIn";
import "./Navbar.css";
import { axiosInstance } from "./lib/axios";

const Navbar = () => {
    const isLoggedIn = useAuthStore(state => state.isLoggedIn);
    const setIsLoggedIn = useAuthStore(state => state.setIsLoggedIn);
    const setIsLoggedOut = useAuthStore(state => state.setIsLoggedOut);

    const login = async () =>{
        const resp = await axiosInstance.get('/auth/login');
        responseData = resp.data
        console.log(responseData)

        if (responseData.statusCode === 200){
            authUrl = responseData.url;
            window.open(url, "Authenticate Composio", "width=300,height=200");
        }
        else {
            console.log(resp);
            alert("Unable to generate Authentication Url");
        }

        setIsLoggedIn();
    }
    const logout = () => setIsLoggedOut();

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <div className="navbar-title">Calendar</div>
                <div className="navbar-actions">
                    {!isLoggedIn ? (
                        <button className="navbar-button" onClick={login}>
                            Login
                        </button>
                    ) : (
                        <button className="navbar-button navbar-button-logout" onClick={logout}>
                            Logout
                        </button>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;