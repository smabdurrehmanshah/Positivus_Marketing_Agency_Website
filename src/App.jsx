import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import CTA from "./components/CTA";
import CaseStudies from "./components/CaseStudies";
import WorkingProcess from "./components/WorkingProcess";
import Team from "./components/Team";
import Testemonials from "./components/Testemonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="font-primary">
      <Navbar></Navbar>
      <Hero></Hero>
      <Services></Services>
      <CTA></CTA>
      <CaseStudies></CaseStudies>
      <WorkingProcess></WorkingProcess>
      <Team></Team>
      <Testemonials></Testemonials>
      <Contact></Contact>
      <Footer></Footer>
    </div>
  );
}

export default App;
