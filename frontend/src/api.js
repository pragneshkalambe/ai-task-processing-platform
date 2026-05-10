import axios from "axios";

const API = axios.create({
    baseURL : "http://192.168.49.2:30008/api"
});

export default API;