"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import { useAnnouncementsStore } from "@/store/announcements-store"
import { Megaphone, AlertCircle, Info } from "lucide-react"
import { formatDate } from "@/lib/utils"

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
}

const priorityConfig = {
  high: {
    icon: AlertCircle,
    color: 'text-red-500',
    bgColor: 'bg-red-100 dark:bg-red-900/20',
    borderColor: 'border-red-200 dark:border-red-800'
  },
  medium: {
    icon: Info,
    color: 'text-yellow-500',
    bgColor: 'bg-yellow-100 dark:bg-yellow-900/20',
    borderColor: 'border-yellow-200 dark:border-yellow-800'
  },
  low: {
    icon: Megaphone,
    color: 'text-blue-500',
    bgColor: 'bg-blue-100 dark:bg-blue-900/20',
    borderColor: 'border-blue-200 dark:border-blue-800'
  }
}

export default function AnnouncementsPage() {
  const { announcements } = useAnnouncementsStore()

  // Sort announcements by date (newest first)
  const sortedAnnouncements = [...announcements].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4 text-gradient">
            Announcements
          </h1>
          <p className="text-xl text-muted-foreground">
            Stay informed with the latest updates and important notices
          </p>
        </motion.div>

        {/* Announcements List */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="space-y-6"
        >
          {sortedAnnouncements.map((announcement) => {
            const config = priorityConfig[announcement.priority]
            const Icon = config.icon

            return (
              <motion.div key={announcement.id} variants={item}>
                <Card className={`border-l-4 ${config.borderColor} hover:shadow-xl transition-all`}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4 flex-1">
                        <div className={`h-12 w-12 rounded-xl ${config.bgColor} flex items-center justify-center flex-shrink-0`}>
                          <Icon className={`h-6 w-6 ${config.color}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${config.bgColor} ${config.color}`}>
                              {announcement.priority.toUpperCase()}
                            </span>
                            <span className="text-sm text-muted-foreground">
                              {formatDate(announcement.date)}
                            </span>
                          </div>
                          <CardTitle className="text-xl mb-2">
                            {announcement.title}
                          </CardTitle>
                          <CardDescription className="text-base">
                            {announcement.description}
                          </CardDescription>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">
                        Posted by: <span className="font-medium text-foreground">{announcement.author}</span>
                      </span>
                      {announcement.attachment && (
                        <a
                          href={announcement.attachment}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-bennett-purple hover:underline font-medium"
                        >
                          View Attachment →
                        </a>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>

        {announcements.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <Megaphone className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">No announcements at the moment.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
