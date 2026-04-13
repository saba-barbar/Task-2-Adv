
import Header from "./assets/components/Header/Header";
import './App.css'
import TopBanner from "./assets/components/TopBanner/TopBanner";
import NavBar from "./assets/components/NavBar/NavBar";
import Hero from "./assets/components/Hero/Hero";
import OurBenefets from "./assets/components/OurBenefets/OurBenefets";
import OurTestimonials from "./assets/components/OurTestimonials/OurTestimonials";
import Navigate from "./assets/components/OurNavigate/Navigate";
import FAQSection from "./assets/components/FAQ/FAQSection";
import Footer from "./assets/components/Footer/Footer";
function App() {

  return (
    <>
      <Header>
        <TopBanner paragraph="Admission is Open, Grab your seat now" img="/icons/header-icon.svg"/>
        <NavBar logo="/icons/nav-icon.svg" logoText="Littel Learners"
          items={["Home", "About Us", "Academics", "Admissions", "Student Life", "Contact"]}/>
        <Hero img="/images/hero-image.svg" />
      </Header>
      <OurBenefets />
      <OurTestimonials />
      <FAQSection />
      <Navigate />
      <Footer/>
    </>
  )
}

export default App
