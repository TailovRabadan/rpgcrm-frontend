import axios from 'axios';

export const api = axios.create({
    baseURL: 'http://localhost:8080/api/v1',
    headers: {
        'Content-Type': 'application/json'
    },
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('rpgcrm_token');
    const isAuthEndpoint = config.url?.includes('/auth/');
    if (token && !isAuthEndpoint){
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401 && !error.config?.url?.includes('/auth/')) {
            localStorage.removeItem('rpgcrm_token')
        }
        return Promise.reject(error);
    }
);