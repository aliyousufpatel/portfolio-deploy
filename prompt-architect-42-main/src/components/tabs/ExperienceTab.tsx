import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Users, Image as ImageIcon } from "lucide-react";

const experienceData = [
  {
    title: "Professional Chapter Member",
    organization: "Add your chapter name here",
    description: "Add details about your professional chapter membership and contributions.",
    certificate: null
  },
  {
    title: "Volunteer Experience",
    organization: "Add your volunteer organization",
    description: "Describe your volunteer work and its impact.",
    certificate: null
  }
];

const ExperienceTab = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-foreground mb-6">Professional Experience</h2>
      
      <div className="grid md:grid-cols-2 gap-6">
        {experienceData.map((exp, index) => (
          <Card key={index} className="p-6 bg-card border-border glow-hover">
            <div className="flex items-start gap-4 mb-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">{exp.title}</h3>
                <p className="text-primary font-medium">{exp.organization}</p>
              </div>
            </div>
            
            <p className="text-muted-foreground mb-4">{exp.description}</p>
            
            {/* Scrollable certificate section */}
            <ScrollArea className="h-48 w-full rounded-lg border border-border">
              <div className="p-4 flex items-center justify-center bg-muted/30">
                <div className="text-center space-y-2">
                  <ImageIcon className="w-12 h-12 text-muted-foreground mx-auto" />
                  <p className="text-sm text-muted-foreground">Add your certificate image here</p>
                </div>
              </div>
            </ScrollArea>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ExperienceTab;
