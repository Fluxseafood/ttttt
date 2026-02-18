import axios from "axios";

const API_BASE = "http://52.204.116.23:5000/api/v1"; 

export default () => {
  return axios.create({
    baseURL: API_BASE,
  });
};