import { Heart, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto flex flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="mb-2 text-lg font-bold text-primary">Prity Kumari</h2>
          <p className="max-w-xl text-sm text-muted-foreground">
            Software developer focused on backend engineering and AI-powered applications.
          </p>
        </div>
        <Button asChild variant="outline" className="w-fit gap-2">
          <a href="mailto:ps1405440@gmail.com"><Mail className="h-4 w-4" /> ps1405440@gmail.com</a>
        </Button>
      </div>
      <div className="border-t py-4 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Prity Kumari · Made with <Heart className="mx-1 inline h-4 w-4 text-red-500" /> using Next.js
      </div>
    </footer>
  )
}
