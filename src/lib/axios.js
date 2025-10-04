import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "https://katalyst-backend-zlx6.onrender.com",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, 
});