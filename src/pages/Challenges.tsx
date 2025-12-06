// src/pages/Challenges/index.tsx
import React from "react";
import styled from "styled-components";

const Wrapper = styled.section`
  width: 100%;
  background: #2b945f; /* full width background fixed */
  padding: 120px 0;
  display: block;
`;

const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 40px;
`;

const Heading = styled.h2`
  text-align: center;
  color: #ffffff;
  font-size: 52px;
  font-weight: 800;
  margin-bottom: 20px;
`;

const Subtext = styled.p`
  text-align: center;
  color: #ffffff;
  font-size: 18px;
  opacity: 0.9;
  margin-bottom: 80px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 45px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: #0c3740;
  padding: 50px;
  border-radius: 0px;
  position: relative;
  min-height: 260px;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0px 20px 40px rgba(0, 0, 0, 0.25);
  }

  &:after {
    content: "";
    position: absolute;
    bottom: 0;
    right: 0;
    width: 70px;
    height: 40px;
    background: #2b945f;
    clip-path: polygon(100% 0, 0% 100%, 100% 100%);
  }
`;

const Number = styled.div`
  font-size: 26px;
  font-weight: 700;
  color: white;
  margin-bottom: 20px;
`;

const Title = styled.h4`
  font-size: 22px;
  font-weight: 700;
  color: white;
  margin-bottom: 15px;
`;

const Desc = styled.p`
  font-size: 16px;
  color: white;
  opacity: 0.9;
  line-height: 1.5;
`;

export default function Challenges() {
  return (
    <Wrapper>
      <Container>
        <Heading>Simplifying your toughest tech challenges</Heading>

        <Subtext>
          We tackle complexities that exceed standard product development agency competencies.
        </Subtext>

        <Grid>
          <Card>
            <Number>/ 01</Number>
            <Title>Digital transformation</Title>
            <Desc>
              Reimagine your business with new product development services that uplift user
              experience and unlock new revenue streams.
            </Desc>
          </Card>

          <Card>
            <Number>/ 02</Number>
            <Title>Technology consulting</Title>
            <Desc>
              Get a new perspective on your challenges, align technical expertise with your goals,
              and future-proof your technology stack.
            </Desc>
          </Card>

          <Card>
            <Number>/ 03</Number>
            <Title>Software modernization</Title>
            <Desc>
              Rebuild outdated systems with scalable, secure product design processes focused on
              reliability and performance.
            </Desc>
          </Card>

          <Card>
            <Number>/ 04</Number>
            <Title>Team extension</Title>
            <Desc>
              Augment your team with skilled software engineers who integrate into your workflow and
              enhance project delivery quality.
            </Desc>
          </Card>
        </Grid>
      </Container>
    </Wrapper>
  );
}
