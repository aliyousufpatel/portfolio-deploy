import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const skillsData = {
  "Programming Languages": ["Python", "Java", "JavaScript", "C++", "TypeScript"],
  "Web Development": ["React", "HTML/CSS"],
  "Database": ["MySQL", "MongoDB", "PostgreSQL"],
  "Tools & Technologies": ["Git", "VS Code", "Figma", "Docker"],
  "Soft Skills": ["Problem Solving", "Team Collaboration", "Communication", "Time Management"]
};

const SkillsTab = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-foreground mb-6">Skills & Expertise</h2>
      
      {Object.entries(skillsData).map(([category, skills]) => (
        <Card key={category} className="p-6 bg-card border-border glow-hover">
          <h3 className="text-xl font-semibold text-foreground mb-4">{category}</h3>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <Badge 
                key={skill} 
                variant="secondary"
                className="px-4 py-2 text-sm bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all glow-hover"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
};

export default SkillsTab;
