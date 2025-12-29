import axiosInstance from "./axiosInstance";

export const getEvents = () => axiosInstance.get("/events");
