import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor for friendly error handling
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    let message = 'حصل خطأ في الاتصال بالخادم. اتأكد من الإنترنت وحاول تاني.';

    if (error.response?.data instanceof Blob) {
      try { error.response.data = JSON.parse(await error.response.data.text()); } catch {}
    }

    if (error.response) {
      // Backend returned error
      message = error.response.data?.message || 'حصل خطأ غير متوقع.';
    } else if (error.request) {
      // No response received
      message = 'تعذر الاتصال بالخادم. اتأكد من تشغيل الإنترنت.';
    }

    error.friendlyMessage = message;
    error.status = error.response?.status;
    error.data = error.response?.data;
    return Promise.reject(error);
  }
);

export default api;
