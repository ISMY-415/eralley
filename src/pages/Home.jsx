import HeroSection from '../components/home/HeroSection';
import CategoryCards from '../components/home/CategoryCards';
import LatestArticles from '../components/home/LatestArticles';
import PhotographyGrid from '../components/home/PhotographyGrid';

const Home = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <CategoryCards />
      <LatestArticles />
      <PhotographyGrid />
    </div>
  );
};

export default Home;
