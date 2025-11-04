import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Event } from '@/types'

interface EventsStore {
  events: Event[]
  addEvent: (event: Event) => void
  updateEvent: (id: string, event: Partial<Event>) => void
  deleteEvent: (id: string) => void
  getEventById: (id: string) => Event | undefined
  getUpcomingEvents: () => Event[]
  getPastEvents: () => Event[]
}

const initialEvents: Event[] = [
  {
    id: '1',
    title: 'TechFest 2025',
    description: 'Annual technical festival featuring hackathons, coding competitions, tech talks, and innovation showcases. Join us for three days of technology and innovation.',
    venue: 'Main Auditorium',
    date: '2025-03-15',
    time: '10:00 AM',
    status: 'upcoming',
    organizer: 'Technical Department',
    category: 'Technical',
  },
  {
    id: '2',
    title: 'Cultural Night',
    description: 'An evening of music, dance, and cultural performances celebrating the diversity of Bennett University. Featuring performances from various cultural clubs.',
    venue: 'Open Air Theatre',
    date: '2025-02-20',
    time: '6:00 PM',
    status: 'upcoming',
    organizer: 'Cultural Department',
    category: 'Cultural',
  },
  {
    id: '3',
    title: 'Sports Week 2025',
    description: 'Week-long sports tournament featuring cricket, football, basketball, badminton, and athletics. Inter-department competitions with exciting prizes.',
    venue: 'Sports Complex',
    date: '2025-04-01',
    time: '8:00 AM',
    status: 'upcoming',
    organizer: 'Sports Department',
    category: 'Sports',
  },
  {
    id: '4',
    title: 'Academic Excellence Seminar',
    description: 'Seminar on research methodologies, academic writing, and career guidance. Guest speakers from industry and academia.',
    venue: 'Conference Hall',
    date: '2025-02-10',
    time: '2:00 PM',
    status: 'upcoming',
    organizer: 'Academic Department',
    category: 'Academic',
  },
  {
    id: '5',
    title: 'Freshers Welcome 2024',
    description: 'Grand welcome event for new students with performances, games, and networking opportunities. A memorable start to your Bennett journey.',
    venue: 'Main Auditorium',
    date: '2024-08-15',
    time: '5:00 PM',
    status: 'past',
    organizer: 'Cultural Department',
    category: 'Cultural',
  },
  {
    id: '6',
    title: 'Hackathon 2024',
    description: '24-hour coding marathon where teams built innovative solutions. Over 200 participants competed for exciting prizes and internship opportunities.',
    venue: 'Computer Lab',
    date: '2024-11-20',
    time: '9:00 AM',
    status: 'past',
    organizer: 'Technical Department',
    category: 'Technical',
  },
  {
    id: '7',
    title: 'Annual Day 2024',
    description: 'Grand celebration of achievements with cultural performances, awards ceremony, and guest speakers. A night to remember.',
    venue: 'Main Auditorium',
    date: '2024-12-15',
    time: '6:00 PM',
    status: 'past',
    organizer: 'Cultural Department',
    category: 'Cultural',
  },
  {
    id: '8',
    title: 'Photography Workshop',
    description: 'Learn the art of photography from professional photographers. Hands-on sessions covering composition, lighting, and editing.',
    venue: 'Media Lab',
    date: '2025-02-25',
    time: '11:00 AM',
    status: 'upcoming',
    organizer: 'Media Department',
    category: 'Workshop',
  },
]

export const useEventsStore = create<EventsStore>()(
  persist(
    (set, get) => ({
      events: initialEvents,
      
      addEvent: (event) =>
        set((state) => ({
          events: [...state.events, event],
        })),
      
      updateEvent: (id, updatedEvent) =>
        set((state) => ({
          events: state.events.map((event) =>
            event.id === id ? { ...event, ...updatedEvent } : event
          ),
        })),
      
      deleteEvent: (id) =>
        set((state) => ({
          events: state.events.filter((event) => event.id !== id),
        })),
      
      getEventById: (id) => {
        return get().events.find((event) => event.id === id)
      },
      
      getUpcomingEvents: () => {
        return get().events.filter((event) => event.status === 'upcoming')
      },
      
      getPastEvents: () => {
        return get().events.filter((event) => event.status === 'past')
      },
    }),
    {
      name: 'events-storage',
    }
  )
)
