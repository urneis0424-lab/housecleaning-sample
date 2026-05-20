import { BeforeAfter } from './components/BeforeAfter';
import { Footer, VoiceFaqAreaContact } from './components/VoiceFaqAreaContact';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Price } from './components/Price';
import { ReasonsAndFlow } from './components/ReasonsAndFlow';
import { Services } from './components/Services';
import { Trouble } from './components/Trouble';

export default function App() {
  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-[945px] overflow-hidden bg-white">
        <Hero />
        <Trouble />
        <Services />
        <Price />
        <BeforeAfter />
        <ReasonsAndFlow />
        <VoiceFaqAreaContact />
      </main>
      <Footer />
    </>
  );
}
