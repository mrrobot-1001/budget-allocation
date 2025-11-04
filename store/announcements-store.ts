import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Announcement } from '@/types'

interface AnnouncementsStore {
  announcements: Announcement[]
  addAnnouncement: (announcement: Announcement) => void
  updateAnnouncement: (id: string, announcement: Partial<Announcement>) => void
  deleteAnnouncement: (id: string) => void
  getAnnouncementById: (id: string) => Announcement | undefined
}

const initialAnnouncements: Announcement[] = [
  {
    id: '1',
    title: 'Mid-Semester Examination Schedule Released',
    description: 'The mid-semester examination schedule for all programs has been released. Please check the academic portal for your personalized timetable. Exams will commence from March 1st, 2025.',
    date: '2025-02-01',
    author: 'Academic Department',
    priority: 'high',
  },
  {
    id: '2',
    title: 'Registration Open for TechFest 2025',
    description: 'Registration is now open for TechFest 2025. Students can register for various events including hackathons, coding competitions, and tech talks. Early bird registration closes on February 15th.',
    date: '2025-01-25',
    author: 'Technical Department',
    priority: 'high',
  },
  {
    id: '3',
    title: 'Library Timings Extended During Exams',
    description: 'The university library will remain open 24/7 during the examination period (March 1-15). Students can utilize the extended hours for their preparation.',
    date: '2025-02-05',
    author: 'Administration',
    priority: 'medium',
  },
  {
    id: '4',
    title: 'Cultural Night Auditions Announcement',
    description: 'Auditions for Cultural Night performances will be held on February 10th in the Open Air Theatre. Students interested in showcasing their talents in music, dance, or drama should register by February 8th.',
    date: '2025-01-30',
    author: 'Cultural Department',
    priority: 'medium',
  },
  {
    id: '5',
    title: 'Sports Week Team Registration',
    description: 'Team registration for Sports Week 2025 is now open. Departments can register their teams for various sports including cricket, football, basketball, and badminton. Registration deadline: March 15th.',
    date: '2025-02-03',
    author: 'Sports Department',
    priority: 'medium',
  },
  {
    id: '6',
    title: 'Campus Safety Guidelines Update',
    description: 'Updated campus safety guidelines have been issued. All students are requested to carry their ID cards at all times and follow the designated entry/exit points. Visitor policy has been revised.',
    date: '2025-01-28',
    author: 'Discipline Department',
    priority: 'high',
  },
  {
    id: '7',
    title: 'Photography Workshop Registration',
    description: 'Limited seats available for the Photography Workshop on February 25th. Learn from professional photographers and enhance your skills. Register through the student portal.',
    date: '2025-02-02',
    author: 'Media Department',
    priority: 'low',
  },
  {
    id: '8',
    title: 'Scholarship Applications Open',
    description: 'Applications for merit-based scholarships for the academic year 2025-26 are now open. Eligible students can apply through the academic portal. Last date for submission: February 28th.',
    date: '2025-01-20',
    author: 'Academic Department',
    priority: 'high',
  },
]

export const useAnnouncementsStore = create<AnnouncementsStore>()(
  persist(
    (set, get) => ({
      announcements: initialAnnouncements,
      
      addAnnouncement: (announcement) =>
        set((state) => ({
          announcements: [...state.announcements, announcement],
        })),
      
      updateAnnouncement: (id, updatedAnnouncement) =>
        set((state) => ({
          announcements: state.announcements.map((announcement) =>
            announcement.id === id ? { ...announcement, ...updatedAnnouncement } : announcement
          ),
        })),
      
      deleteAnnouncement: (id) =>
        set((state) => ({
          announcements: state.announcements.filter((announcement) => announcement.id !== id),
        })),
      
      getAnnouncementById: (id) => {
        return get().announcements.find((announcement) => announcement.id === id)
      },
    }),
    {
      name: 'announcements-storage',
    }
  )
)
