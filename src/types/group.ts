export interface GroupUser {
  id: string
  name: string | null
  email: string
  createdAt: string
}

export interface GroupDetails {
  id: string
  name: string
  createdAt: string
  updatedAt: string
  _count: {
    users: number
    recipes: number
    weeklyMenus: number
  }
  users: GroupUser[]
}

export interface CreateGroupRequest {
  name: string
}

export interface UpdateGroupRequest {
  name: string
}

export interface JoinGroupRequest {
  groupId: string
}

export interface PaginatedGroupsResponse {
  data: GroupDetails[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}
