import axios from "axios";

export const api = axios.create({
  baseURL: "https://pftqrdpktzvurqulotfa.supabase.co/rest/v1",
  timeout: 10000,
  headers: {
    apikey: "sb_publishable_FViHZDjB4bDJCoo92LutOA_7uklJf9u",
  },
});

api.interceptors.response.use(
  (response) => response.data,
  (error) => Promise.reject(error),
);

export const getItems = async () => {
  const get = await api.get("/board_practice_tasks");
  return get;
};

export const createItem = async (newItem) => {
  console.log(newItem);
  return await api.post("/board_practice_tasks", newItem);
};

export const updateItem = async ({ id, updatedItem }) => {
  return await api.patch(`/board_practice_tasks/${id}`, updatedItem);
};

export const deleteItem = async (id) => {
  return await api.delete(`/board_practice_tasks?id=eq.${id}`);
};
