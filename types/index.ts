export interface CabinetMember {
  id: string
  name: string
  role: string
  department: string
  year: string
  email: string
  linkedin?: string
  phone?: string
  bio?: string
  achievements?: string[]
  image?: string
}

export interface Department {
  id: string
  name: string
  description: string
  icon: string
  memberCount: number
}

export interface Event {
  id: string
  title: string
  description: string
  venue: string
  date: string
  time: string
  poster?: string
  status: 'upcoming' | 'past'
  organizer: string
  category: string
  gallery?: string[]
}

export interface Announcement {
  id: string
  title: string
  description: string
  date: string
  author: string
  priority: 'high' | 'medium' | 'low'
  attachment?: string
}

export interface Feedback {
  id: string
  name: string
  rollNumber: string
  department: string
  email: string
  message: string
  date: string
}

export interface AdminUser {
  username: string
  password: string
  isAuthenticated: boolean
}

export type DepartmentType = 
  | 'cultural' 
  | 'sports' 
  | 'academic' 
  | 'technical' 
  | 'media' 
  | 'discipline'
