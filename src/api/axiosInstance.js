import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://694d926cad0f8c8e6e20fb32.mockapi.io/event/api",
});
console.log("Axios Instance Base URL:", axiosInstance.defaults.baseURL);

export default axiosInstance;
