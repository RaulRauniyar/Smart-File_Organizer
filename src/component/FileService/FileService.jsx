import axios from "axios";

const API_URL = "http://localhost:8080/api/files";

export const uploadFile = (file) => {
  const formData = new FormData();
  formData.append("file", file);
  return axios.post(`${API_URL}/upload`, formData);
};
