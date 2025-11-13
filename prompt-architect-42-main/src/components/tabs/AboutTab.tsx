import { Card } from "@/components/ui/card";

const AboutTab = () => {
  return (
    <Card className="p-8 bg-card border-border glow-hover">
      <h2 className="text-3xl font-bold text-foreground mb-6">About Me</h2>
      <div className="space-y-4 text-muted-foreground leading-relaxed">
        <p>
          Welcome to my portfolio! I'm a passionate Computer Science student currently pursuing my B-tech 
          in Computer Science and Business Systems.
        </p>
        <p>
          I'm enthusiastic about technology, innovation, and creating solutions that make a difference. 
          My journey in tech has been exciting, and I'm constantly learning and growing in this dynamic field.
        </p>
        <p>
          Through this portfolio, you'll get to know more about my educational background, skills, projects, 
          and achievements. Feel free to explore and connect with me!
        </p>
      </div>
    </Card>
  );
};

export default AboutTab;
