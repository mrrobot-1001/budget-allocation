"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import { Users, Calendar, Megaphone, Award, ArrowRight, Sparkles } from "lucide-react"
import { useCabinetStore } from "@/store/cabinet-store"
import { useEventsStore } from "@/store/events-store"
import { useAnnouncementsStore } from "@/store/announcements-store"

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

export default function Home() {
  const { members, departments } = useCabinetStore()
  const { events } = useEventsStore()
  const { announcements } = useAnnouncementsStore()

  const stats = [
    {
      icon: Users,
      label: "Cabinet Members",
      value: members.length,
      color: "text-bennett-purple"
    },
    {
      icon: Award,
      label: "Departments",
      value: departments.length,
      color: "text-bennett-gold"
    },
    {
      icon: Calendar,
      label: "Upcoming Events",
      value: events.filter(e => e.status === 'upcoming').length,
      color: "text-bennett-blue"
    },
    {
      icon: Megaphone,
      label: "Active Announcements",
      value: announcements.length,
      color: "text-bennett-orange"
    }
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-bennett-lightBg via-white to-bennett-lightBg dark:from-bennett-darkBg dark:via-gray-900 dark:to-bennett-darkBg">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto px-4 py-20 md:py-32 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-flex items-center space-x-2 bg-gradient-bennett text-white px-6 py-2 rounded-full mb-6 shadow-lg"
            >
              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-medium">Welcome to Bennett Cabinet</span>
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gradient">
              Student Cabinet Portal
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Empowering student leadership, fostering excellence, and building a vibrant campus community at Bennett University
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/cabinet">
                <Button size="lg" className="group">
                  View Cabinet
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/events">
                <Button size="lg" variant="outline">
                  Explore Events
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div key={index} variants={item}>
                <Card className="text-center hover:scale-105 transition-transform">
                  <CardContent className="pt-6">
                    <stat.icon className={`h-12 w-12 mx-auto mb-4 ${stat.color}`} />
                    <div className="text-4xl font-bold mb-2">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-4xl font-bold mb-6">About Student Cabinet</h2>
            <p className="text-lg text-muted-foreground mb-8">
              The Bennett University Student Cabinet is the apex student body responsible for organizing 
              and managing various academic, cultural, technical, and sports activities. We work tirelessly 
              to create an enriching campus experience, foster leadership skills, and represent the voice 
              of the student community.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <Card>
                <CardHeader>
                  <CardTitle className="text-bennett-purple">Our Mission</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    To empower students through leadership opportunities and create a vibrant, inclusive campus culture
                  </CardDescription>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-bennett-gold">Our Vision</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    To be the catalyst for positive change and excellence in all aspects of student life
                  </CardDescription>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-bennett-blue">Our Values</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Integrity, innovation, inclusivity, and excellence in everything we do
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-bennett text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold mb-6">Get Involved</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Have feedback, suggestions, or want to get involved? We'd love to hear from you!
            </p>
            <Link href="/feedback">
              <Button size="lg" variant="secondary" className="shadow-xl">
                Share Your Feedback
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
