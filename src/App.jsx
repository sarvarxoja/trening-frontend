import Hero from './components/Hero.jsx';
import Details from './components/Details.jsx';
import Program from './components/Program.jsx';
import Speakers from './components/Speakers.jsx';
import Prices from './components/Prices.jsx';
import Contacts from './components/Contacts.jsx';
import Registration from './components/Registration.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <main>
        <Hero />
        <Details />
        <Program />
        <Speakers />
        <Prices />
        <Contacts />
        <Registration />
      </main>
      <Footer />
    </>
  );
}
