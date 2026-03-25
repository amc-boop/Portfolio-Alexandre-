import { useRef } from 'react';
import HeroDark from './components/PremiumLanding/HeroDark';
import HeroLight from './components/HeroLight';
import AiSection from './components/AiSection';
import DataVizSection from './components/DataVizSection';

export default function App() {
  const heroRef = useRef(null);

  return (
    <main className="w-full overflow-hidden bg-black">

      {/* 1. Sombre avec la lampe torche */}
      <HeroDark sectionRef={heroRef} />

      {/* 2. Claire avec le texte dynamique */}
      <HeroLight />

      {/* 3. AI for humans avec le cercle et les boutons */}
      <AiSection />

      {/* 4. Data Visualisation sur fond gris foncé */}
      <DataVizSection />

    </main>
  );
}