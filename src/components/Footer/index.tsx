// src/components/layout/Footer.tsx
import React from 'react';
import styled from 'styled-components';
import { COLORS } from '../../styles/global';

const FooterWrap = styled.footer`
  background: ${COLORS.darkGreen};
  color: ${COLORS.white};
  padding: 60px 20px;
`;

const Inner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display:flex;
  justify-content:space-between;
  gap:20px;
  flex-wrap:wrap;
`;

const Col = styled.div`
  min-width:200px;
`;

const CTA = styled.div`
  background:${COLORS.lightGreen};
  color:${COLORS.black};
  padding:12px 18px;
  border-radius:6px;
  font-weight:700;
  display:inline-block;
`;

export default function Footer(){
  return (
    <FooterWrap>
      <Inner>
        <Col>
          <h3>Code Nest</h3>
          <p>Launch, Scale & Succeed with Code Nest</p>
          <CTA>Get a Free Quote</CTA>
        </Col>
        <Col>
          <h4>Services</h4>
          <ul>
            <li>Web Development</li>
            <li>App Development</li>
            <li>Digital Marketing</li>
          </ul>
        </Col>
        <Col>
          <h4>Contact</h4>
          <p>contact@codenest.com</p>
          <p>California, USA</p>
        </Col>
      </Inner>
    </FooterWrap>
  );
}
