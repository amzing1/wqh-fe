export interface APIResponse<T extends Record<string, any>> {
  code: string;
  data: T;
  errorMessage: string;
  success: boolean;
  userTip: string;
  traceId: string
}
export interface ProjectInfoResVO {
  projectId: string
  projectType: 'product' | 'service' | 'store'
  categoryId: string
  categoryName: string
  projectCoverUrl: string[]
  projectName: string
  projectDescription: string
  keyWord: string
  artifactType: string
}

export interface LoginParams {
  phone: string;
  password: string;
}

export interface User {
    /** 用户id */
    id?: number
    /** 用户名 */
    userName?: string
    /* 用户头像 */
    avatar?: string
    /* 用户性别 */
    gender?: 0 | 1
    /* 用户邮箱 */
    email?: string
    /* 用户昵称 */
    nickname?: string
    /* 用户电话 */
    tel?: string
    /** 用户状态 */
    status?: 0 | 1
    /** 备注 */
    remark?: string
    userId: string
    token: string
  }