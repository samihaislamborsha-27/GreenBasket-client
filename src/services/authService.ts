import api from "@/lib/api";

export const registerUser = async (data: FormData) => {
    const response = await api.post("/auth/register", data);
    return response.data;
};

export const loginUser = async (data: {
    email: string;
    password: string;
}) => {
    const response = await api.post("/auth/login", data);
    return response.data;
};

export const getCurrentUser = async () => {
    const response = await api.get("/auth/me");
    return response.data;
};
