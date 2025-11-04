import { z } from "zod"

export const feedbackSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  rollNumber: z.string().min(5, "Please enter a valid roll number"),
  department: z.string().min(1, "Please select a department"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
})

export type FeedbackFormData = z.infer<typeof feedbackSchema>

export const loginSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  password: z.string().min(6, "Password must be at least 6 characters"),
})

export type LoginFormData = z.infer<typeof loginSchema>

export const memberSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  role: z.string().min(2, "Role must be at least 2 characters"),
  department: z.string().min(1, "Please select a department"),
  year: z.string().min(1, "Please select a year"),
  email: z.string().email("Please enter a valid email address"),
  linkedin: z.string().url("Please enter a valid URL").optional().or(z.literal("")),
  phone: z.string().optional(),
  bio: z.string().optional(),
})

export type MemberFormData = z.infer<typeof memberSchema>

export const eventSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  venue: z.string().min(2, "Venue must be at least 2 characters"),
  date: z.string().min(1, "Please select a date"),
  time: z.string().min(1, "Please enter a time"),
  organizer: z.string().min(2, "Organizer must be at least 2 characters"),
  category: z.string().min(1, "Please select a category"),
  status: z.enum(["upcoming", "past"]),
})

export type EventFormData = z.infer<typeof eventSchema>

export const announcementSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  author: z.string().min(2, "Author must be at least 2 characters"),
  priority: z.enum(["high", "medium", "low"]),
})

export type AnnouncementFormData = z.infer<typeof announcementSchema>
