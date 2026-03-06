import axios from "axios";

const api = axios.create({
    baseURL: `${import.meta.env.VITE_API_URL}/api/auth`,
    withCredentials: true,
});

export const login = async ({email, password}) => {
    const response = await api.post("/login", { email, password });
    return response.data;
};

export const register = async ({email, password}) => {
    const response = await api.post("/register", { email, password });
    return response.data;
};

export default api;