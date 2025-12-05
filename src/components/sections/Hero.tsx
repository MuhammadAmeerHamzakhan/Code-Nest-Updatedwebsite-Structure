// src/components/sections/Hero.tsx
import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { COLORS } from '../../styles/global';
import heroImg from '../../assets/images/hero-bg.jpg';

const HeroWrap = styled.section`
  min-height: 68vh;
  display: flex;
  align-items: center;
  background: #2b945f; /* Light Green */
  color: ${COLORS.white};
  position: relative;
  padding: 80px 20px;
`;

const Inner = styled.div`
  max-width:1200px;
  margin: 0 auto;
  display:flex;
  gap:40px;
  align-items:center;
  justify-content:space-between;
`;

const Left = styled.div`
  flex:1;
`;

const Title = styled.h1`
  font-size: clamp(32px, 6vw, 72px);
  line-height: 1;
  margin:0;
  font-weight:800;
`;

const Subtitle = styled.p`
  color: rgba(255,255,255,0.9);
  max-width:520px;
  margin-top:18px;
`;

const CTA = styled.a`
  display:inline-block;
  margin-top:28px;
  background:${COLORS.lightGreen};
  color:${COLORS.white};
  padding:12px 16px;
  border-radius:8px;
  font-weight:700;
`;

const Right = styled.div`
  width: 420px;
  max-width:40%;
  opacity:0.95;
`;

const ImageBox = styled.div`
  background-image: url(${heroImg});
  background-size: cover;
  background-position: center;
  height: 260px;
  border-radius: 8px;
  box-shadow: 0 20px 40px rgba(12,55,64,0.25);
`;

export default function Hero(){
  return (
    <HeroWrap>
      <Inner>
        <Left>
          <motion.div initial={{opacity:0, x:-20}} animate={{opacity:1, x:0}} transition={{duration:0.6}}>
            <Title>Simplifying your toughest tech challenges</Title>
            <Subtitle>
              Welcome to Code Nest - your growth partner in web development, app solutions and digital marketing.
            </Subtitle>
            <CTA href="#contact">Get a Free Quote</CTA>
          </motion.div>
        </Left>
        <Right>
          <motion.div initial={{scale:0.98}} animate={{scale:1}} transition={{duration:0.6}}>
            <ImageBox />
          </motion.div>
        </Right>
      </Inner>
    </HeroWrap>
  );
}
