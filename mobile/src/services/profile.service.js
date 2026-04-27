import API from "./api";

export const setupProfile = (data) => {
  return API.post("/profile/setup", data);
};