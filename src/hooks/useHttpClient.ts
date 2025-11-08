import { useState, useCallback } from 'react';
import type { HttpRequest, HttpResponse } from '../types/http';
import type { AxiosRequestConfig, AxiosResponse } from 'axios';
import axios from 'axios';


export const useHttpClient = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendRequest = useCallback(async (request: HttpRequest): Promise<HttpResponse> => {
    setLoading(true);
    setError(null);
    
    const startTime = Date.now();
    
    try {
      const config: AxiosRequestConfig = {
        method: request.method,
        url: request.url,
        headers: request.headers,
        params: request.queryParams,
        data: request.method !== 'GET' ? request.body : undefined,
      };

      const response: AxiosResponse = await axios(config);
      const endTime = Date.now();

      return {
        status: response.status,
        statusText: response.statusText,
        headers: response.headers as Record<string, string>,
        data: response.data,
        time: endTime - startTime,
        size: JSON.stringify(response.data).length,
      };
    } catch (err: any) {
      const endTime = Date.now();
      
      if (err.response) {
        return {
          status: err.response.status,
          statusText: err.response.statusText,
          headers: err.response.headers as Record<string, string>,
          data: err.response.data,
          time: endTime - startTime,
          size: JSON.stringify(err.response.data).length,
        };
      } else {
        setError(err.message);
        throw err;
      }
    } finally {
      setLoading(false);
    }
  }, []);

  return { sendRequest, loading, error };
};