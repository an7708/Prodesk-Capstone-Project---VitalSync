    import axios from 'axios';

    const api = axios.create({
    baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
    //timeout: 15000,
    headers: {
        'Content-Type': 'application/json',
    },
    });

    api.interceptors.request.use(
    (config) => {
        // const token = localStorage.getItem('vitalsync_token');
        // if (token) {
        // config.headers.Authorization = `Bearer ${token}`;
        // console.log(`Token Attached → ${config.url}`); 
        // } else {
        // console.log(`No token found for ${config.url}`);
        // }
        const raw = localStorage.getItem('vitalsync-auth');
        if (raw) {
            try {
            const parsed = JSON.parse(raw);
            const token = parsed?.state?.token;
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
            } catch (e) {}
        }
        return config;
    },
    (error) => Promise.reject(error)
);

    api.interceptors.response.use(
    (response) => response,
    (error) => {
    if (error.response?.status === 401) {
        const url = error.config?.url || '';

        if (url.includes('/login') || 
            url.includes('/auth') || 
            url.includes('/appointments') || 
            url.includes('/doctors') ||
            url.includes('/patients')) {
            console.log("401 Ignored for:", url);
            return Promise.reject(error);
        }

        console.log("Logging out due to 401");
        localStorage.removeItem('vitalsync_token');
        localStorage.removeItem('vitalsync_user');
        window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);
    export default api;