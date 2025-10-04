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
        const responseData = resp.data
        console.log(responseData)

        if (responseData.statusCode === 200){
            const authUrl = responseData.url;
            window.open(authUrl, "Authenticate Composio", "width=300,height=200");
        }
        else {
            console.log(resp);
            alert("Unable to generate Authentication Url");
        }

        setIsLoggedIn();
    }
    const logout = () => setIsLoggedOut();

    return (
        <div className="flex w-full bg-neutral-900 px-12 border-b border-neutral-700 font-serif items-center justify-between h-20">
            <div className="text-4xl text-white font-serif">
                Calender
            </div>
            <div>
                {isLoggedIn ? (
                    <div>
                        <button className="px-4 py-2 bg-neutral-300 text-neutral-800 text-[16px] rounded-xl cursor-pointer">Logout</button>
                    </div>
                ) : (
                    <div>
                        <button onClick={login} className="px-4 py-2 bg-neutral-300 text-neutral-800 text-[16px] rounded-xl cursor-pointer">Login</button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Navbar;