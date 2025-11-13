import { Card } from "@/components/ui/card";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Trophy, Image as ImageIcon } from "lucide-react";

const achievementsData = [
  {
    title: "Completion of CPP Training",
    description: "Successfully completed C++ programming training, strengthening problem-solving and coding skills",
    date: "8 march 2025"
  },
  {
    title: "German Vocabulary",
    description: "Acquired foundational German vocabulary to enhance language proficiency and communication skills.",
    date: "2/12/2024-22/1/2025"
  },
  {
    title: "First Aid Basic Training",
    description: "Completed certified first aid training, gaining essential knowledge to respond effectively in emergencies.",
    date: "02/12/2025-02/12/2025"
  }
];

const AchievementsTab = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-foreground mb-6">Achievements & Awards</h2>
      
      {/* Horizontal scrollable achievement pictures */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-foreground mb-4">Achievement Gallery</h3>
        <ScrollArea className="w-full whitespace-nowrap rounded-lg border border-border">
          <div className="flex gap-4 p-4">
            {[1, 2, 3, 4, 5].map((item) => (
              <Card key={item} className="flex-shrink-0 w-80 h-56 bg-muted/30 border-border flex items-center justify-center">
                <div className="text-center space-y-2">
                  <ImageIcon className="w-12 h-12 text-muted-foreground mx-auto" />
                  <p className="text-sm text-muted-foreground">Achievement Photo {item}</p>
                </div>
              </Card>
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </div>

      {/* Achievement details */}
      <div className="space-y-6">
        {achievementsData.map((achievement, index) => (
          <Card key={index} className="p-6 bg-card border-border glow-hover">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Trophy className="w-6 h-6 text-primary" />
              </div>
              
              <div className="flex-1">
                <div className="flex items-start justify-between flex-wrap gap-2 mb-2">
                  <h3 className="text-xl font-semibold text-foreground">{achievement.title}</h3>
                  <span className="text-sm text-muted-foreground">{achievement.date}</span>
                </div>
                <p className="text-muted-foreground">{achievement.description}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AchievementsTab;
