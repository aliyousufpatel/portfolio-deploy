import { User } from "lucide-react";

interface ProfileSectionProps {
  name?: string;
  title?: string;
  bio?: string;
  imageUrl?: string;
}

const ProfileSection = ({ 
  name = "Patel Ali Yousuf", 
  title = "3rd year computer and buisness system student at JSPM's Rajarshi Shahu College of Engineering,Pune",
  bio = "Fuelled by curiosity and code, I’m on a mission to turn ideas into innovation through continuous learning.",
  imageUrl = "/profile.png",
}: ProfileSectionProps) => {
  return (
    <div className="flex flex-col items-center text-center space-y-6 py-12">
      {/* Profile Image - Easily replaceable */}
      <div className="relative group">
        <div className="w-40 h-40 rounded-full bg-gradient-to-br from-primary to-primary-glow p-1 glow-border">
          <div className="w-full h-full rounded-full bg-card flex items-center justify-center overflow-hidden">
            {imageUrl ? (
              <img src={imageUrl} alt={name} className="w-full h-full object-cover" />
            ) : (
              <User className="w-20 h-20 text-muted-foreground" />
            )}
          </div>
        </div>
        <div className="absolute inset-0 rounded-full bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="text-xs text-foreground font-medium">Edit Photo</span>
        </div>
      </div>

      {/* Name and Title */}
      <div className="space-y-2">
        <h1 className="text-5xl font-bold text-foreground glow-text">{name}</h1>
        <p className="text-xl text-primary font-medium">{title}</p>
      </div>

      {/* Bio */}
      <p className="text-muted-foreground max-w-2xl leading-relaxed">
        {bio}
      </p>
    </div>
  );
};

export default ProfileSection;
