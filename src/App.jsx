import { useEffect } from 'react';
import Navigation from './components/Navigation.jsx';
import Hero from './components/Hero.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';

function App() {
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      .project-card:hover {
        transform: translateY(-8px);
        box-shadow: 0 16px 36px rgba(0, 0, 0, 0.16);
      }
      .project-card {
        transition: transform 0.3s ease, box-shadow 0.3s ease;
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <>
      <Navigation />
      <Hero />
      <Projects />
      <Contact />
      <footer className="text-center py-3 border-top mt-4">
        <small>© {new Date().getFullYear()} Your Name. Built with React Vite & Bootstrap.</small>
      </footer>
    </>
  );
}

export default App;
