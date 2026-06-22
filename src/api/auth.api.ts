import type { APIResponse, LoginParams, User } from "@/types/api/api";
import client from "./axios";
import type { AxiosResponse } from "axios";

export const AuthApi = {
  login: async (params: LoginParams) => {
    const res = await client.post('/aigc/user/login', params) as AxiosResponse<APIResponse<User>>;
    return res.data
  }
}