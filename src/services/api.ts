import apiClient from '../utils/axiosConfig';

// Authentication APIs
export const registerUser = async (userData: any) => {
  const response = await apiClient.post('user/register', userData);
  return response.data;
};

export const loginUser = async (credentials: any) => {
  const response = await apiClient.post('user/login', credentials);
  return response.data;
};

export const logoutUser = async () => {
  const response = await apiClient.post('user/logout');
  localStorage.removeItem('accessToken');
  localStorage.removeItem('user');
  return response.data;
};

export const getAllUsers = async () => {
  const response = await apiClient.get('user/all-users');
  return response.data;
};

// Task APIs
export const createTask = async (taskData: any) => {
  const response = await apiClient.post('task/new-task', taskData);
  return response.data;
};

export const assignTask = async (taskData: any) => {
  const response = await apiClient.post('task/assign-task', taskData);
  return response.data;
};

export const getAllTasks = async () => {
  const response = await apiClient.get('task/all-tasks');
  return response.data;
};

export const updateTask = async (id: string, taskData: any) => {
  const response = await apiClient.patch(`task/update/${id}`, taskData);
  return response.data;
};

export const updateTaskStatus = async (id: string, status: string) => {
  const response = await apiClient.patch(`task/${id}`, { status });
  return response.data;
};

export const deleteTask = async (id: string) => {
  const response = await apiClient.delete(`task/${id}`);
  return response.data;
};
