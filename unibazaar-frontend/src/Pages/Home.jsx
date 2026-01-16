import React from "react";
import HeroSection from "../components/HeroSection";
import FeaturedCategories from "../components/FeaturedCategories";
import TrendingProducts from "../components/TrendingProducts";
import WhyJoinSection from "../components/WhyJoinSection";
import Testimonials from "../components/Testimonials";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";


const Home = ({ products, trendingProducts, user }) => {
  return (
    <>
      <HeroSection user={user} />
      <FeaturedCategories />
     <TrendingProducts trendingProducts={trendingProducts} />
      <WhyJoinSection />
      <Testimonials />
      <Newsletter />
      <Footer />
    </>
  );
};

export default Home;