import axios from "axios";

const bookBaseUrl = axios.create({
    baseURL: "http://localhost:3000/book"
})

export const userBaseUrl = axios.create({
    baseURL: "http://localhost:3000/auth"
})

bookBaseUrl.interceptors.request.use(
    (config) => {
    const token = JSON.parse(localStorage.getItem("userAuth"))?.token

    if (token) {
        config.headers["Authorization"] = `Bearer ${token}`
    }

    return config
},
    (error) => {
        console.log("auth-req-error", error);
        
    }
)



export default bookBaseUrl; 