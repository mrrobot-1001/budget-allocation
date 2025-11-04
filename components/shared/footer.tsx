import Link from "next/link"
import { Facebook, Twitter, Instagram, Linkedin, Mail } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t bg-muted/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="h-10 w-10 rounded-xl bg-gradient-bennett flex items-center justify-center">
                <span className="text-white font-bold text-xl">B</span>
              </div>
              <span className="font-bold text-lg text-gradient">
                Bennett Cabinet
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Leading student governance at Bennett University, fostering excellence in academics, culture, and sports.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/cabinet" className="text-muted-foreground hover:text-foreground transition-colors">
                  Cabinet
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-muted-foreground hover:text-foreground transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link href="/announcements" className="text-muted-foreground hover:text-foreground transition-colors">
                  Announcements
                </Link>
              </li>
            </ul>
          </div>

          {/* Departments */}
          <div>
            <h3 className="font-semibold mb-4">Departments</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/cabinet/Cultural" className="text-muted-foreground hover:text-foreground transition-colors">
                  Cultural
                </Link>
              </li>
              <li>
                <Link href="/cabinet/Sports" className="text-muted-foreground hover:text-foreground transition-colors">
                  Sports
                </Link>
              </li>
              <li>
                <Link href="/cabinet/Academic" className="text-muted-foreground hover:text-foreground transition-colors">
                  Academic
                </Link>
              </li>
              <li>
                <Link href="/cabinet/Technical" className="text-muted-foreground hover:text-foreground transition-colors">
                  Technical
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Connect With Us</h3>
            <div className="flex space-x-3 mb-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 w-9 rounded-xl bg-muted hover:bg-bennett-purple hover:text-white transition-all flex items-center justify-center"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 w-9 rounded-xl bg-muted hover:bg-bennett-blue hover:text-white transition-all flex items-center justify-center"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 w-9 rounded-xl bg-muted hover:bg-bennett-orange hover:text-white transition-all flex items-center justify-center"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 w-9 rounded-xl bg-muted hover:bg-bennett-blue hover:text-white transition-all flex items-center justify-center"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
            <a
              href="mailto:cabinet@bennett.edu.in"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center space-x-2"
            >
              <Mail className="h-4 w-4" />
              <span>cabinet@bennett.edu.in</span>
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>© {currentYear} Bennett University Student Cabinet. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
