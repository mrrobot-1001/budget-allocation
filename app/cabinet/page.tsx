"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import { useCabinetStore } from "@/store/cabinet-store"
import { Music, Trophy, GraduationCap, Code, Camera, Shield } from "lucide-react"

const iconMap: Record<string, any> = {
  Music,
  Trophy,
  GraduationCap,
  Code,
  Camera,
  Shield,
}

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

export default function CabinetPage() {
  const { departments, getMembersByDepartment } = useCabinetStore()

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4 text-gradient">
            Student Cabinet
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Meet the dedicated leaders driving excellence across various departments at Bennett University
          </p>
        </motion.div>

        {/* Departments Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {departments.map((dept) => {
            const Icon = iconMap[dept.icon]
            const memberCount = getMembersByDepartment(dept.name).length

            return (
              <motion.div key={dept.id} variants={item}>
                <Link href={`/cabinet/${dept.name}`}>
                  <Card className="h-full hover:scale-105 transition-all cursor-pointer group">
                    <CardHeader>
                      <div className="h-16 w-16 rounded-2xl bg-gradient-bennett flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        {Icon && <Icon className="h-8 w-8 text-white" />}
                      </div>
                      <CardTitle className="text-2xl">{dept.name}</CardTitle>
                      <CardDescription>{dept.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                          {memberCount} {memberCount === 1 ? 'Member' : 'Members'}
                        </span>
                        <span className="text-bennett-purple font-medium group-hover:translate-x-1 transition-transform">
                          View →
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </div>
  )
}
