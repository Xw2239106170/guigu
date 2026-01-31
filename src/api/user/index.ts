import request from '@/utils/request'
import type { loginForm, loginResponse, userInfoResponse } from './type'

enum API {
  LOGIN_URL = '/index/login',
  USER_INFO = '/index/info'
}

//登录接口
export const reLogin = (data: loginForm) => request.post<any,loginResponse>(API.LOGIN_URL,data)


//用户信息返回接口
export const userInfo = (data: string) => request.get<userInfoResponse>(API.USER_INFO)
