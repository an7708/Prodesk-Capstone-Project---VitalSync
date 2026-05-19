    import axios from 'axios';

    const api = axios.create({
    baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
    timeout: 15000,
    headers: {
        'Content-Type': 'application/json',
    },
    });

    api.interceptors.request.use((config) => {
    const token = localStorage.getItem('vitalsync_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
    });
    

    // api.interceptors.response.use(
    // (response) => response,
    // (error) => {
    //     if (error.response?.status === 401) {
    //     console.log('401 on:', error.config?.url);
    //     }
    //     return Promise.reject(error);
    // }
    // );

    api.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error("API Error:", error.response?.status, error.config?.url);
        
        if (error.response?.status === 401) {
        const url = error.config?.url || '';
        if (!url.includes('/login')) {
            localStorage.removeItem('vitalsync_token');
            localStorage.removeItem('vitalsync_user');
            window.location.href = '/login';
        }
        }
        return Promise.reject(error);
    }
);
    export default api;