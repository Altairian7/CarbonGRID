import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Crisis from './components/Crisis';
import HardwareTrust from './components/HardwareTrust';
import DeploymentModel from './components/DeploymentModel';
import TrustLogic from './components/TrustLogic';
import Impact from './components/Impact';
import TheAsk from './components/TheAsk';
import Footer from './components/Footer';

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-slate-900 text-white antialiased light:bg-slate-50 light:text-slate-900 transition-colors duration-300">
        <Navbar />
        <main className="min-h-screen">
          <Hero />
          <Crisis />
          <HardwareTrust />
          <DeploymentModel />
          <TrustLogic />
          <Impact />
          <TheAsk />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
