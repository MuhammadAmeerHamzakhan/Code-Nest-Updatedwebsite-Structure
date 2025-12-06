// src/components/layout/Header.tsx
import React from 'react';
import styled from 'styled-components';
import { COLORS } from '../../styles/global';
import { Link } from 'react-router-dom';

const Wrapper = styled.header`
  position: sticky;
  top: 0;
  z-index: 40;
  background: ${COLORS.white};
  border-bottom: 1px solid rgba(0,0,0,0.06);
`;

const Inner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 14px 20px;
  display:flex;
  align-items:center;
  justify-content:space-between;
`;

const Logo = styled.div`
  font-weight:800;
  color: ${COLORS.darkGreen};
  font-size: 20px;
`;

const Nav = styled.nav`
  display:flex;
  gap: 22px;
  align-items:center;
`;

const ContactBtn = styled(Link)`
  background:${COLORS.lightGreen};
  color: ${COLORS.white};
  padding: 10px 14px;
  border-radius:6px;
  font-weight:600;
`;

export default function Header() {
  return (
    <Wrapper>
      <Inner>
        <Logo>
          <Link to="/">Code Nest</Link>
        </Logo>

        <Nav>
  <Link to="/services">Services</Link>
  <Link to="/challenges">Challenges</Link>
  <Link to="/portfolio">Portfolio</Link>
  <Link to="/about">About</Link>
  <ContactBtn to="/contact">Contact Us</ContactBtn>
</Nav>


      </Inner>
    </Wrapper>
  );
}
