import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { WorldviewSection } from './components/WorldviewSection';
import { CharacterDossierSection } from './components/CharacterDossierSection';
import { FrontlineMapSection } from './components/FrontlineMapSection';
import { CommanderPerksSection } from './components/CommanderPerksSection';
import { MonsterWaveSection } from './components/MonsterWaveSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0B0C0E] text-[#EAE8E3]">
      <Header />

      <main>
        <HeroSection />
        <WorldviewSection />
        <CharacterDossierSection />
        <FrontlineMapSection />
        <CommanderPerksSection />
        <MonsterWaveSection />
      </main>

      <Footer />
    </div>
  );
}
