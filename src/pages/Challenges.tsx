import React from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";

const Wrapper = styled.section`
  width: 100%;
  padding: 160px 0;
  background: linear-gradient(135deg, #2b945f 0%, #207549 100%);
`;

const Container = styled.div`
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 30px;
`;

const Heading = styled.h2`
  text-align: center;
  color: white;
  font-size: 64px;
  font-weight: 900;
  letter-spacing: -1px;
  margin-bottom: 25px;
`;

const Subtext = styled.p`
  text-align: center;
  color: #eafff3;
  font-size: 20px;
  max-width: 640px;
  margin: 0 auto 90px auto;
  opacity: 0.95;
  line-height: 1.6;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 50px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: rgba(13, 55, 60, 0.9);
  padding: 60px;
  border-radius: 22px;
  position: relative;
  transition: 0.35s ease;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.09);
  backdrop-filter: blur(6px);

  /* Rich shadow */
  box-shadow: 0 28px 60px rgba(0, 0, 0, 0.35);

  &:hover {
    transform: translateY(-12px);
    box-shadow: 0 50px 90px rgba(0, 0, 0, 0.45);
  }

  /* Premium metallic corner stripe */
  &::after {
    content: "";
    position: absolute;
    bottom: 0;
    right: 0;

    width: 95px;
    height: 55px;

    background: linear-gradient(135deg, #2af598ff, #009e60);
    opacity: 0.8;

    clip-path: polygon(100% 0, 0 100%, 100% 100%);

    transition: 0.35s ease-in-out;
  }

  &:hover::after {
    transform: translate(10px, 10px) scale(1.1);
    opacity: 1;
  }
`;

const Number = styled.div`
  font-size: 28px;
  font-weight: 700;
  color: #2af598ff;
  opacity: 0.9;
  margin-bottom: 25px;
`;

const Title = styled.h4`
  font-size: 28px;
  font-weight: 800;
  color: white;
  margin-bottom: 18px;
`;

const Desc = styled.p`
  font-size: 17px;
  color: #dafff0;
  opacity: 0.9;
  line-height: 1.7;
  max-width: 92%;
`;

export default function Challenges() {
  return (
    <Wrapper>
      <Container>
        <Heading>We Solve Complex Tech Challenges</Heading>

        <Subtext>
          Powerful engineering solutions designed to elevate your business
          and solve problems traditional teams can’t handle.
        </Subtext>

        <Grid>
          <Card>
            <Number>/ 01</Number>
            <Title>Digital transformation</Title>
            <Desc>
              Reimagine your business with modern solutions that unlock
              growth and elevate your digital footprint.
            </Desc>
          </Card>

          <Card>
            <Number>/ 02</Number>
            <Title>Technology consulting</Title>
            <Desc>
              Make smarter decisions with expert guidance that aligns
              technology with your long-term business goals.
            </Desc>
          </Card>

          <Card>
            <Number>/ 03</Number>
            <Title>Software modernization</Title>
            <Desc>
              Upgrade legacy systems with clean, scalable, and secure
              modern architecture.
            </Desc>
          </Card>

          <Card>
            <Number>/ 04</Number>
            <Title>Team extension</Title>
            <Desc>
              Strengthen your team with highly skilled engineers who
              integrate smoothly into your workflow.
            </Desc>
          </Card>
        </Grid>
      </Container>
    </Wrapper>
  );
}
