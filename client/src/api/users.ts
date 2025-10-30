import axios from "axios";
import { User } from "../types/User";

const API_URL = "http://localhost:5000/api/users";

export const getUsers = async (filters = {}) => {
  const params = new URLSearchParams(filters as any).toString();
  const res = await axios.get(`${API_URL}?${params}`);
  return res.data;
};

export const addUser = async (user: Omit<User, "id" | "createdAt">) => {
  const res = await axios.post(API_URL, user);
  return res.data;
};

export const updateUser = async (id: number, user: Partial<User>) => {
  const res = await axios.put(`${API_URL}/${id}`, user);
  return res.data;
};

export const deleteUser = async (id: number) => {
  await axios.delete(`${API_URL}/${id}`);
};
