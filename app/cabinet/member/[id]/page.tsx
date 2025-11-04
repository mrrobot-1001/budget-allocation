"use client"

import { useParams } from "next/navigation"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { useCabinetStore } from "@/store/cabinet-store"
import { Mail, Linkedin, Phone, ArrowLeft, Award } from "lucide-react"
import { getInitials } from "@/lib/utils"

export default function MemberProfilePage() {
  const params = useParams()
  const memberId = params.id as string
  const { getMemberById } = useCabinetStore()
  
  const member = getMemberById(memberId)

  if (!member) {
    return (
      <div className="min-h-screen py-12">
        <div className="container mx-auto px-4">
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">Member not found.</p>
              <Link href="/cabinet">
                <Button className="mt-4">Back to Cabinet</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link href={`/cabinet/${member.department}`}>
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to {member.department}
            </Button>
          </Link>
        </motion.div>

        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="mb-6">
            <CardHeader>
              <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
                <div className="h-32 w-32 rounded-2xl bg-gradient-bennett flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-5xl">
                    {getInitials(member.name)}
                  </span>
                </div>
                <div className="flex-1">
                  <CardTitle className="text-4xl mb-2">{member.name}</CardTitle>
                  <p className="text-xl text-bennett-purple font-medium mb-1">
                    {member.role}
                  </p>
                  <p className="text-muted-foreground mb-4">
                    {member.department} Department • {member.year}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {member.email && (
                      <a href={`mailto:${member.email}`}>
                        <Button variant="outline" size="sm">
                          <Mail className="mr-2 h-4 w-4" />
                          Email
                        </Button>
                      </a>
                    )}
                    {member.linkedin && (
                      <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
                        <Button variant="outline" size="sm">
                          <Linkedin className="mr-2 h-4 w-4" />
                          LinkedIn
                        </Button>
                      </a>
                    )}
                    {member.phone && (
                      <a href={`tel:${member.phone}`}>
                        <Button variant="outline" size="sm">
                          <Phone className="mr-2 h-4 w-4" />
                          Call
                        </Button>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>
        </motion.div>

        {/* Bio Section */}
        {member.bio && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>About</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{member.bio}</p>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Achievements Section */}
        {member.achievements && member.achievements.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Award className="mr-2 h-5 w-5 text-bennett-gold" />
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {member.achievements.map((achievement, index) => (
                    <li key={index} className="flex items-start">
                      <span className="h-2 w-2 rounded-full bg-bennett-purple mt-2 mr-3 flex-shrink-0"></span>
                      <span className="text-muted-foreground">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  )
}
