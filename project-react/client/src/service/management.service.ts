import { createAsyncThunk } from "@reduxjs/toolkit";
import { Account, LoginPayload, RoleType } from "../interface/interface";
import axios from "axios";
import { API_CONFIG } from "../config/api";
import { encryptPassword, decryptPassword } from "../utils/encryption";

export const getAdmin = createAsyncThunk<Account[]>(
  "admin/getAdmin",
  async () => {
    const response = await axios.get<Account[]>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ACCOUNT}`);
    return response.data.filter((admin) => admin.role === RoleType.Admin);
  }
);

export const getUsers = createAsyncThunk<Account[]>(
  "admin/getUsers",
  async () => {
    const response = await axios.get<Account[]>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ACCOUNT}`);
    return response.data.filter((user) => user.role === RoleType.User);
  }
);

export const loginAdmin = createAsyncThunk<Account, LoginPayload>(
  "admin/loginAdmin",
  async ({ email, password }: LoginPayload) => {
    const response = await axios.get<Account[]>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ACCOUNT}`);
    const admin = response.data.find((admin) => {
      const decryptedPassword = decryptPassword(admin.password);
      return admin.email === email && decryptedPassword === password && admin.role === RoleType.Admin;
    });
    if (admin) {
      return admin;
    } else {
      throw new Error("Invalid email or password");
    }
  }
);

export const loginUser = createAsyncThunk<Account, LoginPayload>(
  "admin/loginUser",
  async ({ email, password }: LoginPayload) => {
    const response = await axios.get<Account[]>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ACCOUNT}`);
    const user = response.data.find((user) => {
      const decryptedPassword = decryptPassword(user.password);
      return user.email === email && decryptedPassword === password && user.role === RoleType.User;
    });
    if (user) {
      return user;
    } else {
      throw new Error("Invalid email or password");
    }
  }
);

export const updateAdminStatus = createAsyncThunk<Account, { id: number, loginStatus: boolean }>(
  "admin/updateAdminStatus",
  async ({ id, loginStatus }: { id: number, loginStatus: boolean }) => {
    const response = await axios.patch<Account>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ACCOUNT}/${id}`, { loginStatus });
    return response.data;
  }
);

export const updateUserLoginStatus = createAsyncThunk<Account, { id: number, status: boolean }>(
  "admin/updateUserStatus",
  async ({ id, status }: { id: number, status: boolean }) => {
    const response = await axios.patch<Account>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ACCOUNT}/${id}`, { status });
    return response.data;
  }
);
export const updateUserStatus = createAsyncThunk<Account, { id: number, loginStatus: boolean }>(
  "admin/updateUserStatus",
  async ({ id, loginStatus }: { id: number, loginStatus: boolean }) => {
    const response = await axios.patch<Account>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ACCOUNT}/${id}`, { loginStatus });
    return response.data;
  }
);

export const addAdmin = createAsyncThunk<Account, Account>(
  "admin/addAdmin",
  async (newAdmin: Account) => {
    const encryptedPassword = encryptPassword(newAdmin.password);
    const response = await axios.post<Account>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ACCOUNT}`, { ...newAdmin, password: encryptedPassword });
    return response.data;
  }
);

export const updateAdmin = createAsyncThunk<Account, Account>(
  "admin/updateAdmin",
  async (updatedAdmin: Account) => {
    const encryptedPassword = encryptPassword(updatedAdmin.password);
    const response = await axios.put<Account>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ACCOUNT}/${updatedAdmin.id}`, { ...updatedAdmin, password: encryptedPassword });
    return response.data;
  }
);

export const deleteAdmin = createAsyncThunk<number, number>(
  "admin/deleteAdmin",
  async (id: number) => {
    await axios.delete(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ACCOUNT}/${id}`);
    return id;
  }
);

export const updateCurrentUserAvatar = createAsyncThunk<Account, Account>(
  "admin/updateCurrentUserAvatar",
  async (updatedUser: Account) => {
    const response = await axios.put<Account>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ACCOUNT}/${updatedUser.id}`, updatedUser);
    return response.data;
  }
);