"use client"

import { useParams } from "next/navigation"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { useCabinetStore } from "@/store/cabinet-store"
import { Mail, Linkedin, ArrowLeft, User } from "lucide-react"
import { getInitials } from "@/lib/utils"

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

export default function DepartmentPage() {
  const params = useParams()
  const department = params.department as string
  const { getMembersByDepartment } = useCabinetStore()
  
  const members = getMembersByDepartment(department)

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link href="/cabinet">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Departments
            </Button>
          </Link>
          <h1 className="text-5xl font-bold mb-4 text-gradient">
            {department} Department
          </h1>
          <p className="text-xl text-muted-foreground">
            Meet the team leading the {department.toLowerCase()} initiatives
          </p>
        </motion.div>

        {/* Members Grid */}
        {members.length > 0 ? (
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {members.map((member) => (
              <motion.div key={member.id} variants={item}>
                <Link href={`/cabinet/member/${member.id}`}>
                  <Card className="h-full hover:scale-105 transition-all cursor-pointer group">
                    <CardHeader>
                      <div className="flex items-start space-x-4">
                        <div className="h-16 w-16 rounded-2xl bg-gradient-bennett flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                          <span className="text-white font-bold text-xl">
                            {getInitials(member.name)}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <CardTitle className="text-xl mb-1 truncate">
                            {member.name}
                          </CardTitle>
                          <p className="text-sm text-bennett-purple font-medium">
                            {member.role}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {member.year}
                          </p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      {member.bio && (
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                          {member.bio}
                        </p>
                      )}
                      <div className="flex items-center space-x-2">
                        {member.email && (
                          <a
                            href={`mailto:${member.email}`}
                            onClick={(e) => e.stopPropagation()}
                            className="h-9 w-9 rounded-xl bg-muted hover:bg-bennett-purple hover:text-white transition-all flex items-center justify-center"
                          >
                            <Mail className="h-4 w-4" />
                          </a>
                        )}
                        {member.linkedin && (
                          <a
                            href={member.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="h-9 w-9 rounded-xl bg-muted hover:bg-bennett-blue hover:text-white transition-all flex items-center justify-center"
                          >
                            <Linkedin className="h-4 w-4" />
                          </a>
                        )}
                        <div className="flex-1"></div>
                        <span className="text-sm text-bennett-purple font-medium group-hover:translate-x-1 transition-transform">
                          View Profile →
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <Card>
            <CardContent className="py-12 text-center">
              <User className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">No members found in this department.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
