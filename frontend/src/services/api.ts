import axios from 'axios';

const API_URL = 'http://localhost:8000/api/v1';

export const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const scanUrl = async (url: string) => {
    const response = await api.post('/scan/url', { url });
    return response.data;
};

export const scanEmail = async (headers: string, body?: string) => {
    const response = await api.post('/scan/email', { headers, body });
    return response.data;
};
