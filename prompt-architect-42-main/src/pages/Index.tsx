import ProfileSection from "@/components/ProfileSection";
import TabNavigation from "@/components/TabNavigation";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Background gradient effect */}
      <div className="fixed inset-0 bg-gradient-to-br from-background via-background to-secondary/20 pointer-events-none" />
      
      {/* Main content */}
      <div className="relative z-10 container mx-auto px-4 py-8 max-w-7xl">
        <ProfileSection 
          name="Patel Ali Yousuf"
          title="Computer Science Student"
          bio="Passionate about technology and innovation. Currently pursuing B.Tech in Computer Science and Business Systems at JSPM's Rajarshi Shahu College of Engineering, Pune."
        />
        
        <div className="mt-12">
          <TabNavigation />
        </div>
      </div>

      {/* Decorative glow effects */}
      <div className="fixed top-20 left-20 w-96 h-96 bg-primary/20 rounded-full blur-[128px] pointer-events-none" />
      <div className="fixed bottom-20 right-20 w-96 h-96 bg-primary-glow/20 rounded-full blur-[128px] pointer-events-none" />
    </div>
  );
};

export default Index;
