// src/pages/Home/index.tsx
import React from "react";
import styled from "styled-components";

import Hero from "../../components/sections/Hero";
import Services from "../../components/sections/Services";
import CaseStudies from "../../components/sections/CaseStudies";
import ContactForm from "../../components/sections/ContactForm";
import Challenges from "../Challenges"; // ✅ Your Challenges page used as a section

const Page = styled.main`
  overflow-x: hidden;
`;

const SectionWrap = styled.section`
  max-width: 1200px;
  margin: 0 auto;
  padding: 60px 20px;
`;

export default function Home() {
  return (
    <Page>
      {/* HERO SECTION */}
      <Hero />

      {/* SERVICES SECTION */}
      <SectionWrap>
        <Services />
      </SectionWrap>

      {/* CHALLENGES SECTION (NEW) */}
      <SectionWrap>
        <Challenges />
      </SectionWrap>

      {/* CASE STUDIES */}
      <SectionWrap>
        <CaseStudies />
      </SectionWrap>

      {/* CONTACT FORM */}
      <SectionWrap>
        <ContactForm />
      </SectionWrap>
    </Page>
  );
}
