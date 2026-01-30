import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Positioning } from './components/Positioning';
import { Solutions } from './components/Solutions';
import { Services } from './components/Services';
import { Compliance } from './components/Compliance';
import { Deliverables } from './components/Deliverables';
import { Technology } from './components/Technology';
import { Ecosystem } from './components/Ecosystem';
import { Footer } from './components/Footer';

function App() {
  return (
    <main className="font-sans antialiased text-ebit-dark bg-slate-50 selection:bg-ebit-primary selection:text-white">
      <Header />
      <Hero />
      <Services />
      <Positioning />
      <Deliverables />
      <Technology />
      <Ecosystem />
      <Compliance />
      <Solutions />
      <Footer />
    </main>
  );
}

export default App;