import axios from "axios";

const API_URL = import.meta.env.VITE_BACKEND_URL;

const bookBaseUrl = axios.create({
    baseURL: `${API_URL}/book`
})

export const userBaseUrl = axios.create({
    baseURL: `${API_URL}/auth`
}) 

bookBaseUrl.interceptors.request.use(
    (config) => {
    const token = JSON.parse(localStorage.getItem("userAuth"))?.token

    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }

    return config
},
    (error) => {
        console.log("auth-req-error", error);

        return Promise.reject(error)
        
    }
)



export default bookBaseUrl; 