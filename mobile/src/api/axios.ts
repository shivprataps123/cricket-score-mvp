import axios from "axios";

export const api = axios.create({
  baseURL: "http://192.168.29.171:5000",
  timeout: 10000,
});