import axios from 'axios'
import AsyncStorage from "@react-native-async-storage/async-storage";

const API = axios.create({
    baseURL: "http://192.168.1.5:3000",
    headers: {
    "Content-Type": "application/json",
  }
})

API.interceptors.request.use(async (req) => {
  const token = await AsyncStorage.getItem("token");

  console.log("Sending token:", token); 

  if (
    token &&
    !req.url.includes("/auth/login") &&
    !req.url.includes("/auth/signup")
  ) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});

export default API;