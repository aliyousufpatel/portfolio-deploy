import { Card } from "@/components/ui/card";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Award, Image as ImageIcon } from "lucide-react";

const certificationsData = [
  {
    title: "Completion of CPP Training",
    description:
      "Successfully completed C++ programming training, strengthening problem-solving and coding skills.",
    date: "8 March 2025",
    img: "c1.jpg", // Image in 'public' folder
  },
  {
    title: "German Vocabulary",
    description:
      "Acquired foundational German vocabulary to enhance language proficiency and communication skills.",
    date: "2 Dec 2024 – 22 Jan 2025",
    img: "c4.jpg", // Image in 'public' folder
  },
  {
    title: "Brazillian jiu-jitsu for Beginners",
    description:
      "Completed certified first aid training, gaining essential knowledge to respond effectively in emergencies.",
    date: "2 Dec 2025",
    img: "c3.jpg", // Image in 'public' folder
  },
  {
    title: "First Aid Basic Training",
    description:
      "Completed certified first aid training, gaining essential knowledge to respond effectively in emergencies.",
    date: "2 Dec 2025",
    img: "c2.jpg", // Image in 'public' folder
  },
];

const CertificationsTab = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-foreground mb-6">Certifications</h2>

      {/* Horizontal scrollable certificate gallery */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-foreground mb-4">Certificate Gallery</h3>
        <ScrollArea className="w-full whitespace-nowrap rounded-lg border border-border">
          <div className="flex gap-4 p-4">
            {certificationsData.map((cert, index) => (
              <Card
                key={index}
                className="flex-shrink-0 w-80 h-56 bg-muted/30 border-border flex flex-col items-center justify-center overflow-hidden"
              >
                {cert.img ? (
                  <img
                    src={`/${cert.img}`} // ✅ Works perfectly with Vite or CRA
                    alt={cert.title}
                    className="w-full h-full object-cover rounded-lg"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                    <ImageIcon className="w-10 h-10 mb-2" />
                    <p>No Image</p>
                  </div>
                )}
              </Card>
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </div>

      {/* Certification details */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certificationsData.map((cert, index) => (
          <Card
            key={index}
            className="p-6 bg-card border-border hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start gap-4 mb-3">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Award className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">{cert.title}</h3>
                <p className="text-xs text-muted-foreground">{cert.date}</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">{cert.description}</p>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CertificationsTab;
