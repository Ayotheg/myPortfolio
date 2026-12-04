import { BeyondCode } from "./components/BeyondCode.jsx";
import { Contact } from "./components/Contact.jsx";
import { Education } from "./components/Education.jsx";
import { Footer } from "./components/Footer.jsx";
import { Hackathons } from "./components/Hackathons.jsx";
import { Hero } from "./components/Hero.jsx";
import { Projects } from "./components/Projects.jsx";
import { Stack } from "./components/Stack.jsx";

export default function App() {
  return (
    <div className="box-border w-full bg-paper">
      <main className="mx-auto box-border max-w-[640px] px-6 pt-[clamp(96px,10vw,144px)] pb-16">
        <Hero />
        <Projects />
        <Stack />
        <Education />
        <Hackathons />
        <BeyondCode />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}
