import axios from "axios";
import { auth } from "../firebase/config";

const api = axios.create({
  baseURL: "http://localhost:8000/api/",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  async (config) => {
    const user = auth.currentUser;
    if (user) {
      try {
        const token = await user.getIdToken();
        config.headers.Authorization = `Bearer ${token}`;
      } catch (error) {
        console.error("Error securing Firebase auth token for backend:", error);
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

export const getComponents = (params = {}) =>
  api.get("components/", { params });
export const getBuilds = (uid) =>
  api.get(`builds/`, { params: { firebase_uid: uid } });
export const createBuild = (data) => api.post("builds/", data);
export const updateBuild = (id, data) => api.put(`builds/${id}/`, data);
export const deleteBuild = (id) => api.delete(`builds/${id}/`);

export const checkCompatibility = (data) =>
  api.post("check-compatibility/", data);

export const compareBuilds = (data) => api.post("builds/compare/", data);
export const recommendBuild = (data) => api.post("builds/recommend/", data);

export default api;
