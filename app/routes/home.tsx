import Hero from "../../components/Hero";
import Courses from "../../components/Courses";
import About from "../../components/About";
import JoinBanner from "../../components/JoinBanner";
import Students from "../../components/Students";
import Feedback from "../../components/Feedback";
import Faq from "../../components/Faq";
import Companies from "../../components/Companies";

export default function Home() {
  return (
    <>
      <Hero />
      <Courses />
      <About />
      <JoinBanner />
      <Students />
      <Feedback />
      <Faq />
      <Companies />
    </>
  );
}