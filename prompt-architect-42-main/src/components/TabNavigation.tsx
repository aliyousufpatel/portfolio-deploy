import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { GraduationCap, Code, Briefcase, FolderGit2, Award, Trophy, Mail, User } from "lucide-react";
import AboutTab from "./tabs/AboutTab";
import EducationTab from "./tabs/EducationTab";
import SkillsTab from "./tabs/SkillsTab";
import ExperienceTab from "./tabs/ExperienceTab";
import ProjectsTab from "./tabs/ProjectsTab";
import CertificationsTab from "./tabs/CertificationsTab";
import ContactTab from "./tabs/ContactTab";

const TabNavigation = () => {
  return (
    <Tabs defaultValue="about" className="w-full">
      <TabsList className="w-full grid grid-cols-4 lg:grid-cols-8 gap-2 bg-card/50 backdrop-blur-sm p-2 rounded-xl sticky top-4 z-10">
        <TabsTrigger value="about" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">
          <User className="w-4 h-4 mr-2" />
          <span className="hidden sm:inline">About</span>
        </TabsTrigger>
        <TabsTrigger value="education" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">
          <GraduationCap className="w-4 h-4 mr-2" />
          <span className="hidden sm:inline">Education</span>
        </TabsTrigger>
        <TabsTrigger value="skills" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">
          <Code className="w-4 h-4 mr-2" />
          <span className="hidden sm:inline">Skills</span>
        </TabsTrigger>
        
        <TabsTrigger value="projects" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">
          <FolderGit2 className="w-4 h-4 mr-2" />
          <span className="hidden sm:inline">Projects</span>
        </TabsTrigger>
        <TabsTrigger value="certifications" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">
          <Award className="w-4 h-4 mr-2" />
          <span className="hidden sm:inline">Certificates</span>
        </TabsTrigger>

        <TabsTrigger value="contact" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">
          <Mail className="w-4 h-4 mr-2" />
          <span className="hidden sm:inline">Contact</span>
        </TabsTrigger>
      </TabsList>

      <div className="mt-8">
        <TabsContent value="about" className="animate-fade-in">
          <AboutTab />
        </TabsContent>
        <TabsContent value="education" className="animate-fade-in">
          <EducationTab />
        </TabsContent>
        <TabsContent value="skills" className="animate-fade-in">
          <SkillsTab />
        </TabsContent>
        <TabsContent value="experience" className="animate-fade-in">
          <ExperienceTab />
        </TabsContent>
        <TabsContent value="projects" className="animate-fade-in">
          <ProjectsTab />
        </TabsContent>
        <TabsContent value="certifications" className="animate-fade-in">
          <CertificationsTab />
        </TabsContent>

        <TabsContent value="contact" className="animate-fade-in">
          <ContactTab />
        </TabsContent>
      </div>
    </Tabs>
  );
};

export default TabNavigation;
