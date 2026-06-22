import axios from 'axios';

const API_BASE = '/api';

const client = axios.create({
  baseURL: API_BASE,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

// 请求拦截器：自动附加 JWT
client.interceptors.request.use((config) => {
  const token = localStorage.getItem('AIGC_TOKEN');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// 响应拦截器：统一错误处理 + token 刷新
// client.interceptors.response.use(
//   (res) => res.data,
//   async (error) => {
//     const originalRequest = error.config;

//     if (error.response?.status === 401 && !originalRequest._retry) {
//       originalRequest._retry = true;
//       const refreshToken = localStorage.getItem('refreshToken');
//       if (refreshToken) {
//         try {
//           const res = await axios.post(`${API_BASE}/auth/refresh`, {}, {
//             headers: { Authorization: `Bearer ${refreshToken}` },
//           });
//           const { accessToken } = res.data.data;
//           localStorage.setItem('accessToken', accessToken);
//           originalRequest.headers.Authorization = `Bearer ${accessToken}`;
//           return client(originalRequest);
//         } catch {
//           localStorage.clear();
//           window.location.href = '/login';
//         }
//       }
//     }

//     const msg = error.response?.data?.message || '请求失败';
//     return Promise.reject(new Error(msg));
//   },
// );

export default client;
