import Navbar from '../components/Navbar';
import BannerCarousel from '../components/BannerCarousel';
import VideoSection from '../components/VideoSection';
import AdScrollSection from '../components/AdScrollSection';
import EmergencySection from '../components/EmergencySection';
import NameCardsSection from '../components/NameCardsSection';
import ContentSection from '../components/ContentSection';
import ContactSection from '../components/ContactSection';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-primary-500 selection:text-white">

      <Navbar />
      <BannerCarousel />
      <VideoSection youtubeLink="https://www.youtube.com/embed/LXb3EKWsInQ" />
      <AdScrollSection />
      <EmergencySection />
      <NameCardsSection />
      <ContentSection />
      <ContactSection />

    </div>
  );
}
