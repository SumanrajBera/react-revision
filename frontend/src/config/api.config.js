import axios from 'axios'

export const api = axios.create({
    baseURL: "http://localhost:3000/api",
    withCredentials: true
})

let refreshPromise = null;

api.interceptors.response.use(
    (response) => response,
    async (error) => {

        let originalRequest = error.config

        if (error.response?.status !== 401 || !originalRequest) {
            return Promise.reject(error)
        }

        if (originalRequest.url?.includes("/auth/refresh")) {
            return Promise.reject(error);
        }

        if (originalRequest._retry) {
            return Promise.reject(error)
        }

        originalRequest._retry = true

        if (!refreshPromise) {

            let currentRequest = api.post("/auth/refresh")

            refreshPromise = currentRequest

            try {
                await currentRequest
            } finally {
                if (refreshPromise === currentRequest) {
                    refreshPromise = null
                }
            }
        } else {
            await refreshPromise
        }

        return api(originalRequest)
    }
)