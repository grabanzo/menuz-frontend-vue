import apiService from './api'
import type {
  GroupDetails,
  CreateGroupRequest,
  UpdateGroupRequest,
  PaginatedGroupsResponse,
} from '@/types/group'
import type { PaginationParams, ApiResponse } from '@/types/common'

class GroupsService {
  async createGroup(groupData: CreateGroupRequest): Promise<GroupDetails> {
    const response = await apiService.post<{ group: GroupDetails }>('/groups/', groupData)
    return response.group
  }

  async getGroups(params?: PaginationParams): Promise<PaginatedGroupsResponse> {
    return await apiService.get<PaginatedGroupsResponse>('/groups/', params)
  }

  async getMyGroup(): Promise<GroupDetails> {
    return await apiService.get<GroupDetails>('/groups/my-group')
  }

  async updateMyGroup(groupData: UpdateGroupRequest): Promise<GroupDetails> {
    const response = await apiService.put<{ group: GroupDetails }>('/groups/my-group', groupData)
    return response.group
  }

  async deleteMyGroup(): Promise<void> {
    await apiService.delete<ApiResponse>('/groups/my-group')
  }
}

export const groupsService = new GroupsService()
export default groupsService
