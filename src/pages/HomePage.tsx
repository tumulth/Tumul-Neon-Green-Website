import React from 'react';
import { Hero } from '../sections/Hero';
import { StatementSection } from '../sections/StatementSection';
import { SelectedWork } from '../sections/SelectedWork';
import { Services } from '../sections/Services';
import { ProcessSection } from '../sections/ProcessSection';
import { About } from '../sections/About';
import { FaqSection } from '../sections/FaqSection';
import { CtaBanner } from '../sections/CtaBanner';

export const HomePage: React.FC<{ onOpenContact: () => void }> = ({ onOpenContact }) => (
  <>
    <Hero />
    <StatementSection />
    <SelectedWork />
    <Services />
    <ProcessSection />
    <About />
    <FaqSection />
    <CtaBanner onOpenContact={onOpenContact} />
  </>
);
