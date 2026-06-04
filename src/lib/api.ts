import { User, UserRole } from "./utils"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api"

type RequestOptions = {
  method?: string
  body?: unknown
  headers?: Record<string, string>
  token?: string
}

class ApiClient {
  private baseUrl: string

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl
  }

  private getHeaders(token?: string): Record<string, string> {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    }
    if (token) {
      headers["Authorization"] = `Bearer ${token}`
    }
    return headers
  }

  async request<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
    const { method = "GET", body, headers: extraHeaders, token } = options
    const url = `${this.baseUrl}${endpoint}`

    const response = await fetch(url, {
      method,
      headers: { ...this.getHeaders(token), ...extraHeaders },
      body: body ? JSON.stringify(body) : undefined,
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: "Request failed" }))
      throw new Error(error.message || `HTTP ${response.status}`)
    }

    return response.json()
  }

  // Auth
  async login(email: string, password: string) {
    return this.request<{ user: User; token: string }>("/auth/login", {
      method: "POST",
      body: { email, password },
    })
  }

  async getProfile(token: string) {
    return this.request<{ user: User }>("/auth/profile", { token })
  }

  // Students
  async getStudents(token: string, params?: Record<string, string>) {
    const query = params ? `?${new URLSearchParams(params)}` : ""
    return this.request<{ students: unknown[] }>(`/students${query}`, { token })
  }

  // Lecturers
  async getLecturers(token: string) {
    return this.request<{ lecturers: unknown[] }>("/lecturers", { token })
  }

  // Results
  async getResults(token: string, params?: Record<string, string>) {
    const query = params ? `?${new URLSearchParams(params)}` : ""
    return this.request<{ results: unknown[] }>(`/results${query}`, { token })
  }

  // Finance
  async getFinance(token: string, params?: Record<string, string>) {
    const query = params ? `?${new URLSearchParams(params)}` : ""
    return this.request<{ transactions: unknown[] }>(`/finance${query}`, { token })
  }

  // Timetable
  async getTimetable(token: string) {
    return this.request<{ timetable: unknown[] }>("/timetable", { token })
  }

  // Notifications
  async getNotifications(token: string) {
    return this.request<{ notifications: unknown[] }>("/notifications", { token })
  }

  // Attendance
  async getAttendance(token: string, params?: Record<string, string>) {
    const query = params ? `?${new URLSearchParams(params)}` : ""
    return this.request<{ attendance: unknown[] }>(`/attendance${query}`, { token })
  }
}

export const api = new ApiClient(API_BASE_URL)