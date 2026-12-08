
import axios from "axios";

const API = axios.create({
    baseURL: "https://nova-6k3v.onrender.com/api",
    headers: {
        "Content-Type": "application/json"
    }
});

export default API;
    