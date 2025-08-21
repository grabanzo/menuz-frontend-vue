import { defineStore } from 'pinia'
import { ref } from 'vue'
import groupsService from '@/services/groups'
import type { GroupDetails, CreateGroupRequest, UpdateGroupRequest, PaginatedGroupsResponse } from '@/types/group'
import type { PaginationParams } from '@/types/common'

export const useGroupsStore = defineStore('groups', () => {
  // State
  const myGroup = ref<GroupDetails | null>(null)
  const availableGroups = ref<GroupDetails[]>([])
  const pagination = ref({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  })
  const loading = ref(false)
  const error = ref<string | null>(null)

  // Actions
  async function createGroup(groupData: CreateGroupRequest) {
    loading.value = true
    error.value = null
    
    try {
      const group = await groupsService.createGroup(groupData)
      myGroup.value = group
      return group
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Error al crear grupo'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function fetchMyGroup() {
    loading.value = true
    error.value = null
    
    try {
      const group = await groupsService.getMyGroup()
      myGroup.value = group
      return group
    } catch (err: any) {
      if (err.response?.status === 403) {
        myGroup.value = null
      } else {
        error.value = err.response?.data?.message || 'Error al obtener mi grupo'
      }
      throw err
    } finally {
      loading.value = false
    }
  }

  async function fetchAvailableGroups(params?: PaginationParams) {
    loading.value = true
    error.value = null
    
    try {
      const response = await groupsService.getGroups(params)
      availableGroups.value = response.data
      pagination.value = response.pagination
      return response
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Error al obtener grupos disponibles'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function updateMyGroup(groupData: UpdateGroupRequest) {
    loading.value = true
    error.value = null
    
    try {
      const group = await groupsService.updateMyGroup(groupData)
      myGroup.value = group
      return group
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Error al actualizar grupo'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function deleteMyGroup() {
    loading.value = true
    error.value = null
    
    try {
      await groupsService.deleteMyGroup()
      myGroup.value = null
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Error al eliminar grupo'
      throw err
    } finally {
      loading.value = false
    }
  }

  function clearError() {
    error.value = null
  }

  function resetState() {
    myGroup.value = null
    availableGroups.value = []
    pagination.value = {
      page: 1,
      limit: 10,
      total: 0,
      totalPages: 0,
    }
    error.value = null
  }

  return {
    // State
    myGroup,
    availableGroups,
    pagination,
    loading,
    error,
    
    // Actions
    createGroup,
    fetchMyGroup,
    fetchAvailableGroups,
    updateMyGroup,
    deleteMyGroup,
    clearError,
    resetState,
  }
})
