"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { motion } from "framer-motion"
import { useEventsStore } from "@/store/events-store"
import { Calendar, MapPin, Clock, User } from "lucide-react"
import { formatDate } from "@/lib/utils"
import { Event } from "@/types"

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

export default function EventsPage() {
  const { events } = useEventsStore()
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>('all')
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)

  const filteredEvents = events.filter(event => {
    if (filter === 'all') return true
    return event.status === filter
  })

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-5xl font-bold mb-4 text-gradient">
            Events
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Stay updated with all the exciting events happening at Bennett University
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-2xl border p-1 bg-muted/50">
            <Button
              variant={filter === 'all' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setFilter('all')}
              className="rounded-xl"
            >
              All Events
            </Button>
            <Button
              variant={filter === 'upcoming' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setFilter('upcoming')}
              className="rounded-xl"
            >
              Upcoming
            </Button>
            <Button
              variant={filter === 'past' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setFilter('past')}
              className="rounded-xl"
            >
              Past
            </Button>
          </div>
        </div>

        {/* Events Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredEvents.map((event) => (
            <motion.div key={event.id} variants={item}>
              <Card 
                className="h-full hover:scale-105 transition-all cursor-pointer group"
                onClick={() => setSelectedEvent(event)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      event.status === 'upcoming' 
                        ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                        : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
                    }`}>
                      {event.status === 'upcoming' ? 'Upcoming' : 'Past'}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-bennett-purple/10 text-bennett-purple">
                      {event.category}
                    </span>
                  </div>
                  <CardTitle className="text-xl group-hover:text-bennett-purple transition-colors">
                    {event.title}
                  </CardTitle>
                  <CardDescription className="line-clamp-2">
                    {event.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2 text-bennett-purple" />
                      {formatDate(event.date)}
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-2 text-bennett-gold" />
                      {event.time}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-2 text-bennett-blue" />
                      {event.venue}
                    </div>
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-2 text-bennett-orange" />
                      {event.organizer}
                    </div>
                  </div>
                  <Button 
                    variant="ghost" 
                    className="w-full mt-4 group-hover:bg-bennett-purple group-hover:text-white transition-colors"
                  >
                    View Details
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {filteredEvents.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <Calendar className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">No events found.</p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Event Details Dialog */}
      <Dialog open={!!selectedEvent} onOpenChange={() => setSelectedEvent(null)}>
        <DialogContent className="max-w-2xl">
          {selectedEvent && (
            <>
              <DialogHeader>
                <div className="flex items-center space-x-2 mb-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    selectedEvent.status === 'upcoming' 
                      ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                      : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
                  }`}>
                    {selectedEvent.status === 'upcoming' ? 'Upcoming' : 'Past'}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-bennett-purple/10 text-bennett-purple">
                    {selectedEvent.category}
                  </span>
                </div>
                <DialogTitle className="text-2xl">{selectedEvent.title}</DialogTitle>
                <DialogDescription className="text-base">
                  {selectedEvent.description}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 rounded-xl bg-bennett-purple/10 flex items-center justify-center">
                      <Calendar className="h-5 w-5 text-bennett-purple" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Date</p>
                      <p className="font-medium">{formatDate(selectedEvent.date)}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 rounded-xl bg-bennett-gold/10 flex items-center justify-center">
                      <Clock className="h-5 w-5 text-bennett-gold" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Time</p>
                      <p className="font-medium">{selectedEvent.time}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 rounded-xl bg-bennett-blue/10 flex items-center justify-center">
                      <MapPin className="h-5 w-5 text-bennett-blue" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Venue</p>
                      <p className="font-medium">{selectedEvent.venue}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 rounded-xl bg-bennett-orange/10 flex items-center justify-center">
                      <User className="h-5 w-5 text-bennett-orange" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Organizer</p>
                      <p className="font-medium">{selectedEvent.organizer}</p>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
