// src/pages/Home/index.tsx
import React from 'react';
import styled from 'styled-components';
import Hero from '../../components/sections/Hero';
import Services from '../../components/sections/Services';
import CaseStudies from '../../components/sections/CaseStudies';
import ContactForm from '../../components/sections/ContactForm';

const Page = styled.main`
  overflow-x:hidden;
`;

const SectionWrap = styled.section`
  max-width:1200px;
  margin: 0 auto;
  padding: 60px 20px;
`;

export default function Home(){
  return (
    <Page>
      <Hero />
      <SectionWrap>
        <Services />
      </SectionWrap>
      <SectionWrap>
        <CaseStudies />
      </SectionWrap>
      <SectionWrap>
        <ContactForm />
      </SectionWrap>
    </Page>
  );
}
