import type { APIResponse, ProjectInfoResVO } from '@/types/api/api'
import client from './axios'
import type { AxiosResponse } from 'axios'

export const ProjectLApi = {
  getProjectList: async (params: Partial<Pick<ProjectInfoResVO, 'projectName'>>) => {
    const res = await client.get('/aigc/project/list', { params }) as AxiosResponse<APIResponse<ProjectInfoResVO[]>>
    return res.data
  }
}