//返回接口公共数据
interface commonType{
  code:number,
  message:string,
  ok:boolean
}

//登录接口请求数据类型
export interface loginForm {
  username: string
  password: string
}

//登录返回数据类型
interface dataType {
  token: string
}
export interface loginResponse {
  code: number
  data: dataType
}

//用户返回数据类型
interface userInfoType{
  routes:[],
  buttons:[],
  roles:[],
  name:string,
  avatar:string
}
export interface userInfoResponse extends commonType{
  data:userInfoType
}
