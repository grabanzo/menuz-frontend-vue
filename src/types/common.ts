export interface ApiResponse<T = any> {
  data?: T
  message?: string
  error?: string
}

export interface PaginationParams {
  page?: number
  limit?: number
  search?: string
}

export interface HealthResponse {
  status: string
  timestamp: string
  uptime?: number
  database?: string
}
