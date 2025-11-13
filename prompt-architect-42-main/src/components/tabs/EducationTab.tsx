import { Card } from "@/components/ui/card";
import { GraduationCap, Calendar } from "lucide-react";

const educationData = [
  {
    degree: "B.Tech in Computer Science and Business Systems",
    institution: "JSPM's Rajarshi Shahu College of Engineering, Pune",
    period: "2023 - 2027",
    status: "Currently in 3rd Year",
    description: "Pursuing a comprehensive degree that combines technical computer science skills with business acumen."
  },
  {
    degree: "HSC (12th Standard)",
    institution: "R.P NATH Jr. College",
    period: "2023",
    status: "Completed",
    percentage: "83.83%",
    board: "HSC Board"
  },
  {
    degree: "SSC (10th Standard)",
    institution: "Presidency English School",
    period: "2021",
    status: "Completed",
    percentage: "82.20%",
    board: "SSC Board"
  }
];

const EducationTab = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-foreground mb-6">Educational Journey</h2>
      
      {educationData.map((edu, index) => (
        <Card key={index} className="p-6 bg-card border-border glow-hover">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-lg">
              <GraduationCap className="w-6 h-6 text-primary" />
            </div>
            
            <div className="flex-1">
              <div className="flex items-start justify-between flex-wrap gap-2 mb-2">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">{edu.degree}</h3>
                  <p className="text-primary font-medium">{edu.institution}</p>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">{edu.period}</span>
                </div>
              </div>
              
              <div className="space-y-2">
                {edu.description && (
                  <p className="text-muted-foreground">{edu.description}</p>
                )}
                
                <div className="flex flex-wrap gap-4 text-sm">
                  <span className="px-3 py-1 bg-secondary rounded-full text-secondary-foreground">
                    {edu.status}
                  </span>
                  
                  {edu.percentage && (
                    <span className="px-3 py-1 bg-primary/10 text-primary rounded-full font-medium">
                      {edu.percentage}
                    </span>
                  )}
                  
                  {edu.board && (
                    <span className="px-3 py-1 bg-muted text-muted-foreground rounded-full">
                      {edu.board}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default EducationTab;
