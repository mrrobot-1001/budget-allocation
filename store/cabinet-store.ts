import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { CabinetMember, Department } from '@/types'

interface CabinetStore {
  members: CabinetMember[]
  departments: Department[]
  addMember: (member: CabinetMember) => void
  updateMember: (id: string, member: Partial<CabinetMember>) => void
  deleteMember: (id: string) => void
  getMembersByDepartment: (department: string) => CabinetMember[]
  getMemberById: (id: string) => CabinetMember | undefined
}

const initialDepartments: Department[] = [
  {
    id: '1',
    name: 'Cultural',
    description: 'Organizing cultural events, festivals, and celebrations',
    icon: 'Music',
    memberCount: 8,
  },
  {
    id: '2',
    name: 'Sports',
    description: 'Managing sports activities, tournaments, and fitness programs',
    icon: 'Trophy',
    memberCount: 6,
  },
  {
    id: '3',
    name: 'Academic',
    description: 'Academic support, workshops, and educational initiatives',
    icon: 'GraduationCap',
    memberCount: 7,
  },
  {
    id: '4',
    name: 'Technical',
    description: 'Tech events, hackathons, and innovation projects',
    icon: 'Code',
    memberCount: 9,
  },
  {
    id: '5',
    name: 'Media',
    description: 'Content creation, social media, and university communications',
    icon: 'Camera',
    memberCount: 5,
  },
  {
    id: '6',
    name: 'Discipline',
    description: 'Maintaining campus discipline and student welfare',
    icon: 'Shield',
    memberCount: 4,
  },
]

const initialMembers: CabinetMember[] = [
  // Cultural Department
  {
    id: '1',
    name: 'Aarav Sharma',
    role: 'Cultural Secretary',
    department: 'Cultural',
    year: '3rd Year',
    email: 'aarav.sharma@bennett.edu.in',
    linkedin: 'https://linkedin.com/in/aaravsharma',
    bio: 'Passionate about organizing cultural events and bringing the campus together through art and music.',
    achievements: ['Organized Annual Fest 2024', 'Led 15+ cultural events'],
  },
  {
    id: '2',
    name: 'Diya Patel',
    role: 'Cultural Co-Secretary',
    department: 'Cultural',
    year: '2nd Year',
    email: 'diya.patel@bennett.edu.in',
    linkedin: 'https://linkedin.com/in/diyapatel',
    bio: 'Creative mind with a flair for event management and cultural activities.',
    achievements: ['Coordinated Diwali Celebration', 'Managed 10+ events'],
  },
  // Sports Department
  {
    id: '3',
    name: 'Rohan Verma',
    role: 'Sports Secretary',
    department: 'Sports',
    year: '3rd Year',
    email: 'rohan.verma@bennett.edu.in',
    linkedin: 'https://linkedin.com/in/rohanverma',
    bio: 'Sports enthusiast dedicated to promoting fitness and athletic excellence.',
    achievements: ['Organized Inter-College Tournament', 'Led Sports Week 2024'],
  },
  {
    id: '4',
    name: 'Ananya Singh',
    role: 'Sports Co-Secretary',
    department: 'Sports',
    year: '2nd Year',
    email: 'ananya.singh@bennett.edu.in',
    bio: 'Committed to creating opportunities for students to excel in sports.',
    achievements: ['Coordinated Cricket Championship', 'Managed 8+ tournaments'],
  },
  // Academic Department
  {
    id: '5',
    name: 'Arjun Mehta',
    role: 'Academic Secretary',
    department: 'Academic',
    year: '4th Year',
    email: 'arjun.mehta@bennett.edu.in',
    linkedin: 'https://linkedin.com/in/arjunmehta',
    bio: 'Focused on enhancing academic experience through workshops and seminars.',
    achievements: ['Organized 20+ workshops', 'Led Academic Excellence Program'],
  },
  {
    id: '6',
    name: 'Priya Gupta',
    role: 'Academic Co-Secretary',
    department: 'Academic',
    year: '3rd Year',
    email: 'priya.gupta@bennett.edu.in',
    bio: 'Dedicated to supporting students in their academic journey.',
    achievements: ['Conducted Study Sessions', 'Mentored 50+ students'],
  },
  // Technical Department
  {
    id: '7',
    name: 'Karan Malhotra',
    role: 'Technical Secretary',
    department: 'Technical',
    year: '3rd Year',
    email: 'karan.malhotra@bennett.edu.in',
    linkedin: 'https://linkedin.com/in/karanmalhotra',
    bio: 'Tech enthusiast passionate about innovation and coding competitions.',
    achievements: ['Organized Hackathon 2024', 'Led 12+ tech events'],
  },
  {
    id: '8',
    name: 'Sneha Reddy',
    role: 'Technical Co-Secretary',
    department: 'Technical',
    year: '2nd Year',
    email: 'sneha.reddy@bennett.edu.in',
    linkedin: 'https://linkedin.com/in/snehareddy',
    bio: 'Coding enthusiast with a passion for AI and machine learning.',
    achievements: ['Conducted AI Workshop', 'Mentored coding bootcamp'],
  },
  // Media Department
  {
    id: '9',
    name: 'Vikram Joshi',
    role: 'Media Secretary',
    department: 'Media',
    year: '3rd Year',
    email: 'vikram.joshi@bennett.edu.in',
    linkedin: 'https://linkedin.com/in/vikramjoshi',
    bio: 'Creative storyteller managing university communications and social media.',
    achievements: ['Grew social media by 200%', 'Created 100+ content pieces'],
  },
  {
    id: '10',
    name: 'Ishita Kapoor',
    role: 'Media Co-Secretary',
    department: 'Media',
    year: '2nd Year',
    email: 'ishita.kapoor@bennett.edu.in',
    bio: 'Passionate about photography and digital content creation.',
    achievements: ['Managed event coverage', 'Created promotional videos'],
  },
  // Discipline Department
  {
    id: '11',
    name: 'Aditya Kumar',
    role: 'Discipline Secretary',
    department: 'Discipline',
    year: '4th Year',
    email: 'aditya.kumar@bennett.edu.in',
    bio: 'Committed to maintaining a safe and respectful campus environment.',
    achievements: ['Implemented safety protocols', 'Resolved 100+ student issues'],
  },
  {
    id: '12',
    name: 'Riya Sharma',
    role: 'Discipline Co-Secretary',
    department: 'Discipline',
    year: '3rd Year',
    email: 'riya.sharma@bennett.edu.in',
    bio: 'Dedicated to student welfare and campus discipline.',
    achievements: ['Organized awareness campaigns', 'Mediated student conflicts'],
  },
]

export const useCabinetStore = create<CabinetStore>()(
  persist(
    (set, get) => ({
      members: initialMembers,
      departments: initialDepartments,
      
      addMember: (member) =>
        set((state) => ({
          members: [...state.members, member],
        })),
      
      updateMember: (id, updatedMember) =>
        set((state) => ({
          members: state.members.map((member) =>
            member.id === id ? { ...member, ...updatedMember } : member
          ),
        })),
      
      deleteMember: (id) =>
        set((state) => ({
          members: state.members.filter((member) => member.id !== id),
        })),
      
      getMembersByDepartment: (department) => {
        return get().members.filter((member) => member.department === department)
      },
      
      getMemberById: (id) => {
        return get().members.find((member) => member.id === id)
      },
    }),
    {
      name: 'cabinet-storage',
    }
  )
)
