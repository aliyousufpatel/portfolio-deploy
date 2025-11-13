import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Linkedin, Github, MapPin } from "lucide-react";

const contactInfo = [
  { icon: Mail, label: "Email", value: "affanpatel105@gmail.com", href: "mailto:affanpatel105@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91 7020101459", href: "tel:+917020101459+" },
  { icon: MapPin, label: "Location", value: "Pune, Maharashtra, India", href: null },
  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/yourprofile", href: "www.linkedin.com/in/ali-yousuf-71b4802b7"},
  { icon: Github, label: "GitHub", value: "github.com/aliyousufpatel", href: "https://github.com/aliyousufpatel" },
];

const ContactTab = () => {
  return (
    <div className="space-y-6">
      <Card className="p-8 bg-card border-border glow-hover">
        <h2 className="text-3xl font-bold text-foreground mb-6">Get In Touch</h2>
        
        <p className="text-muted-foreground mb-8 text-lg">
          I'm always open to discussing new opportunities, collaborations, or just having a chat about technology. 
          Feel free to reach out through any of the following channels:
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {contactInfo.map((contact, index) => {
            const Icon = contact.icon;
            return (
              <Card key={index} className="p-6 bg-secondary border-border hover:border-primary transition-all">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground mb-1">{contact.label}</p>
                    {contact.href ? (
                      <a 
                        href={contact.href} 
                        className="text-foreground hover:text-primary transition-colors font-medium"
                        target={contact.href.startsWith('http') ? '_blank' : undefined}
                        rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      >
                        {contact.value}
                      </a>
                    ) : (
                      <p className="text-foreground font-medium">{contact.value}</p>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="flex gap-4">
          <Button className="flex-1 bg-primary hover:bg-primary-glow text-primary-foreground glow-hover">
            <Mail className="w-4 h-4 mr-2" />
            Send Email
          </Button>
          <Button variant="outline" className="flex-1 border-primary text-primary hover:bg-primary hover:text-primary-foreground glow-hover">
            Download Resume
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default ContactTab;
