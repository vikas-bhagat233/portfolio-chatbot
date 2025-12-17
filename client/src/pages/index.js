import ChatWindow from "../components/chatbot/ChatWindow";
import Header from "../components/portfolio/Header";
import Projects from "../components/portfolio/Projects";
import About from "../components/portfolio/About";
import Skills from "../components/portfolio/Skills";
import Education from "../components/portfolio/Education";
import Contact from "../components/portfolio/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <About />
      <Education />
      <Projects />
      <Skills />
      <Contact />
      <ChatWindow />
    </>
  );
}
