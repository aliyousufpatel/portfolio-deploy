import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const projectsData = [
  {
    title: "Food-Delivery-System",
    description: "A Food delivery system based on the java development environment made using javaFx",
    technologies: ["Java", "React", "Tailwind CSS"],
    githubUrl: "https://github.com/aliyousufpatel/Food-Delivery-System",
    liveUrl: "#"
  },
  {
    title: "Smart Study Planner",
    description: "A web app that helps students schedule tasks, track progress, and manage deadlines using AI-based reminders.",
    technologies: ["Node.js", "MongoDB", "Express"],
    githubUrl: "#",
    liveUrl: "#"
  },
  {
    title: "CyberGuard Phishing Detector",
    description: "A web-based tool that analyzes URLs or emails to detect potential phishing threats using machine learning.",
    technologies: ["Python", "Machine Learning", "Data Analysis"],
    githubUrl: "#",
    liveUrl: "#"
  }
];

const ProjectsTab = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-foreground mb-6">Notable Projects</h2>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projectsData.map((project, index) => (
          <Card key={index} className="p-6 bg-card border-border glow-hover flex flex-col">
            <h3 className="text-xl font-semibold text-foreground mb-3">{project.title}</h3>
            <p className="text-muted-foreground mb-4 flex-grow">{project.description}</p>
            
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <Badge key={tech} variant="secondary" className="bg-primary/10 text-primary">
                    {tech}
                  </Badge>
                ))}
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <Github className="w-4 h-4 mr-2" />
                  Code
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Live
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ProjectsTab;
