
import axios from 'axios';
import useUserStore from '../store/userStore';

// TODO: Replace with your actual backend URL
const BASE_URL = 'http://192.168.29.18:3001'; // Replace <YOUR_MACHINE_IP_ADDRESS> with your actual machine's IP address

const axiosClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosClient.interceptors.request.use(config => {
  const token = useUserStore.getState().user?.accessToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosClient;
