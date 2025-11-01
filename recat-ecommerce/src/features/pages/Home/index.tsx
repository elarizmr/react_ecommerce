import ProductHeroBanner from "../../sections/ProductHeroBanner";
import ServiceFeatures from "../../sections/ServiceFeatures";
import FeaturedCollections from "../../sections/FeaturedCollections";
import CategoryBanners from "../../sections/CategoryBanners";
import Testimonials from "../../sections/Testimonials";
import BrandLogos from "../../sections/BrandLogos";
const Home = () => {
  return (
    <div>
      <ProductHeroBanner />
      <ServiceFeatures />
      <FeaturedCollections />
      <CategoryBanners />
      <Testimonials />
      <BrandLogos />
    </div>
  );
};

export default Home;
