import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000"
});

export const getServerHealth = () => API.get("/health/prod-sql");
export const getSessions = () => API.get("/sessions.prod-sql");
export const killSession = (spid) => API.post(`/kill/${spid}`);