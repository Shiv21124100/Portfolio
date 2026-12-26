import { BriefcaseBusiness, GraduationCap, Trophy } from "lucide-react"
import { achievements, education, experience } from "@/constants"
import { Card } from "@/components/ui/card"

export default function ResumeDetails() {
  return (
    <section className="container mx-auto grid gap-12 px-4 py-20 lg:grid-cols-2">
      <div id="experience" className="scroll-mt-24">
        <h2 className="mb-8 flex items-center gap-3 text-3xl font-bold">
          <BriefcaseBusiness className="h-7 w-7 text-primary" /> Experience
        </h2>
        <Card className="p-6 sm:p-8">
          <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-xl font-semibold">{experience.role}</h3>
              <p className="text-primary">{experience.company}</p>
            </div>
            <span className="text-sm text-muted-foreground">{experience.location}</span>
          </div>
          <ul className="space-y-3 text-sm leading-6 text-muted-foreground">
            {experience.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {highlight}
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="space-y-12">
        <div id="education" className="scroll-mt-24">
          <h2 className="mb-6 flex items-center gap-3 text-3xl font-bold">
            <GraduationCap className="h-7 w-7 text-primary" /> Education
          </h2>
          <div className="space-y-4">
            {education.map((item) => (
              <Card key={item.institution} className="p-5">
                <div className="flex flex-wrap justify-between gap-2">
                  <h3 className="font-semibold">{item.institution}</h3>
                  <span className="text-sm text-muted-foreground">{item.period}</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{item.program}</p>
                <p className="mt-2 text-sm font-medium text-primary">{item.result}</p>
              </Card>
            ))}
          </div>
        </div>

        <div id="achievements" className="scroll-mt-24">
          <h2 className="mb-6 flex items-center gap-3 text-3xl font-bold">
            <Trophy className="h-7 w-7 text-primary" /> Achievements
          </h2>
          <Card className="p-5">
            <ul className="space-y-3 text-sm leading-6 text-muted-foreground">
              {achievements.map((achievement) => (
                <li key={achievement} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {achievement}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </section>
  )
}
