import axios, { AxiosInstance } from 'axios';
import { apiConfig } from '../config/apiConfig';

export const createHttpClient = (baseURL = apiConfig.baseURL): AxiosInstance =>
  axios.create({
    baseURL,
    timeout: 10000,
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    validateStatus: () => true,
  });
