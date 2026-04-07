import AboutIntro from "../components/blocks/AboutIntro";
import Interests from "../components/blocks/Interests";
import ProfileHeader from "../components/blocks/ProfileHeader";

export default function About() {
  return (
    <div className="bg-background text-foreground mx-auto">
      <ProfileHeader />
      <AboutIntro />
      <Interests />
    </div>
  );
}
