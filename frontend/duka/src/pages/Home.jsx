import Header from '../components/Header'
import Hero from '../components/Hero'
import ProductSection from '../components/ProductSection'
import Footer from '../components/Footer'
import CategoriesSection from '../components/CategoriesSection'
import DealBanner from '../components/DealBanner'
import Reviews from '../components/Reviews'

const Home = () => {
    return ( 
        <>
            <Header />
            <Hero />
            <ProductSection />
            <CategoriesSection />
            <DealBanner />
            <Reviews />
            <Footer />
        </>
     );
}
 
export default Home;