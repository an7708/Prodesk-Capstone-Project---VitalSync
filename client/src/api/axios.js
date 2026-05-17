    import axios from 'axios';

    const api = axios.create({
    baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
    });

    api.interceptors.request.use((config) => {
    const token = localStorage.getItem('vitalsync_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
    });

    api.interceptors.response.use(
    (response) => response,
    (error) => {
        // 401 par KABHI logout mat karo
        // Sirf console mein log karo
        if (error.response?.status === 401) {
        console.log('401 on:', error.config?.url);
        }
        return Promise.reject(error);
    }
);













//     import axios from 'axios';

//     const api = axios.create({
//     baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
//     });

//     api.interceptors.request.use((config) => {
//     const token = localStorage.getItem('vitalsync_token');
//     if (token) {
//         config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//     });

//     api.interceptors.response.use(
//     (response) => response,
//     (error) => {
//         const url = error.config?.url || '';
//         // Sirf /auth/me fail hone par logout karo
//         // Doctors ya stats 401 par logout MAT karo
//         if (error.response?.status === 401 && url.includes('/auth/me')) {
//         localStorage.removeItem('vitalsync_token');
//         localStorage.removeItem('vitalsync_user');
//         window.location.href = '/login';
//         }
        
//         return Promise.reject(error);
//     }
//     );

    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
//     // import axios from 'axios';

//     // const api = axios.create({
//     // baseURL: process.env.REACT_APP_API_URL || 'https://prodesk-capstone-project-vitalsync.onrender.com/api'
//     // //timeout: 15000,
//     // });

//     // api.interceptors.response.use(
//     // (response) => response,
//     // (error) => {
//     //     const isAuthRoute = error.config?.url?.includes('/auth/');
//     //     if (error.response?.status === 401 && !isAuthRoute) {
//     //     // Sirf agar /auth/me fail kare tab logout karo
//     //     const url = error.config?.url || '';
//     //     if (url.includes('/auth/me') || url.includes('/auth/login')) {
//     //         localStorage.removeItem('vitalsync_token');
//     //         localStorage.removeItem('vitalsync_user');
//     //         window.location.href = '/login';
//     //     }
//     //     }
//     //     return Promise.reject(error);
//     // }
//     // );
//     //     api.interceptors.request.use((config) => {
//     // const token = localStorage.getItem('vitalsync_token');
//     // if (token) {
//     //     config.headers.Authorization = `Bearer ${token}`;
//     // }
//     // return config;
//     // });

//     // api.interceptors.response.use(
//     // (response) => response,
//     // (error) => {
//     //     if (error.response?.status === 401) {
//     //     localStorage.removeItem('vitalsync_token');
//     //     localStorage.removeItem('vitalsync_user');
//     //     window.location.href = '/login';
//     //     }
//     //     return Promise.reject(error);
//     // }
//     // );


//     // api.interceptors.response.use(
//     // (response) => response,
//     // (error) => {
//     //     if (error.response?.status === 401) {
//     //     const url = error.config?.url || '';

//     //     // Inme se koi bhi ho toh logout mat karo
//     //     if (url.includes('/login') || 
//     //         url.includes('/auth') || 
//     //         url.includes('/me') || 
//     //         url.includes('/profile')) {
//     //         console.log("Auth related 401 - ignoring logout");
//     //         return Promise.reject(error);
//     //     }

//     //     console.log("Unauthorized - Logging out");
//     //     localStorage.removeItem('vitalsync_token');
//     //     localStorage.removeItem('vitalsync_user');
//     //     window.location.href = '/login';
//     //     }
//     //     return Promise.reject(error);
//     // }
//     // );
//     // api.interceptors.response.use(
//     // (response) => response,
//     // (error) => {
//     //     console.log("🚨 Interceptor Caught Error:", error.response?.status, error.config?.url);

//     //     if (error.response?.status === 401) {
//     //     const url = error.config?.url || '';
        
        
//     //     if (url.includes('/login') || url.includes('/auth/login')) {
//     //         console.log("Login failed - not logging out");
//     //         return Promise.reject(error);
//     //     }

        
//     //     console.log("401 Error - Logging out user");
//     //     localStorage.removeItem('vitalsync_token');
//     //     localStorage.removeItem('vitalsync_user');
//     //     window.location.href = '/login';
//     //     }
//     //     return Promise.reject(error);
//     // }
//     // );
//     // api.interceptors.response.use(
//     // (response) => response,
//     // (error) => {
//     //     if (error.response?.status === 401) {
        
//     //     // Important: Login request pe 401 aaye toh mat logout karo
//     //     const requestUrl = error.config?.url || '';
//     //     if (requestUrl.includes('/login') || requestUrl.includes('/auth/login')) {
//     //         return Promise.reject(error);
//     //     }

//     //     // Baaki cases mein hi logout
//     //     console.log("401 Error - Logging out...");
//     //     localStorage.removeItem('vitalsync_token');
//     //     localStorage.removeItem('vitalsync_user');
//     //     window.location.href = '/login';
//     //     }
//     //     return Promise.reject(error);
//     // }
//     // );
//     // api.interceptors.response.use(
//     // (response) => response,
//     // (error) => {
//     //     if (error.response?.status === 401) {
        
//     //     const url = error.config?.url || '';
//     //     if (url.includes('/login') || url.includes('/auth/login')) {
//     //         return Promise.reject(error);
//     //     }

//     //     localStorage.removeItem('vitalsync_token');
//     //     localStorage.removeItem('vitalsync_user');
//     //     window.location.href = '/login';
//     //     }
//     //     return Promise.reject(error);
//     // }
//     // );

//     // api.interceptors.request.use((config) => {
//     // const token = localStorage.getItem('vitalsync_token');
//     // if (token) {
//     //     config.headers.Authorization = `Bearer ${token}`;
//     // }
//     // return config;
//     // });

//     // api.interceptors.response.use(
//     // (response) => response,
//     // (error) => {
//     //     if (error.response?.status === 401) {
//     //     localStorage.removeItem('vitalsync_token');
//     //     localStorage.removeItem('vitalsync_user');
//     //     window.location.href = '/login';
//     //     }
//     //     return Promise.reject(error);
//     // }
//     // );
// //     api.interceptors.response.use(
// //     (response) => response,
// //     (error) => {
// //         if (error.response?.status === 401) {
// //         const isLoginRequest = error.config?.url?.includes('/login') || 
// //                                 error.config?.url?.includes('/auth/login');

// //         if (!isLoginRequest) {
// //             localStorage.removeItem('vitalsync_token');
// //             localStorage.removeItem('vitalsync_user');
// //             window.location.href = '/login';
// //         }
// //         }
// //         return Promise.reject(error);
// //     }
// // );

//     export default api;