import axios from "axios";

const bookBaseUrl = axios.create({
    baseURL: "http://localhost:3000/book"
})

export const userBaseUrl = axios.create({
    baseURL: "http://localhost:3000/auth"
})

export default bookBaseUrl; 