// src/components/sections/Industries/index.tsx
import React, { useState, useEffect, useRef } from "react";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";

// -------------------------------------------
// INDUSTRY DATA
// -------------------------------------------
const industries = [
  {
    name: "Software / IT",
    desc: "We develop high-quality software solutions, dashboards, and enterprise tools.",
    img: "/images/industry-it.jpg",
  },
  {
    name: "E-Commerce",
    desc: "We create e-commerce apps, storefronts, and complete shopping experiences.",
    img: "/images/industry-ecommerce.jpg",
  },
  {
    name: "Healthcare",
    desc: "We build healthcare and telemedicine systems for providers and patients.",
    img: "/images/industry-health.jpg",
  },
  {
    name: "Finance",
    desc: "We develop financial apps, investment tools, and secure fintech solutions.",
    img: "/images/industry-finance.jpg",
  },
  {
    name: "Logistics",
    desc: "We create tracking, delivery, and transport management platforms.",
    img: "/images/industry-logistics.jpg",
  },
];

// -------------------------------------------
// STYLES
// -------------------------------------------
const Wrapper = styled.section`
  width: 100%;
  padding: 150px 0;
  background: #f4f7fc;
  position: relative;
`;

const Container = styled.div`
  max-width: 1300px;
  margin: 0 auto;
  padding: 0 40px;
`;

const Heading = styled.h2`
  text-align: center;
  font-size: 54px;
  font-weight: 800;
  margin-bottom: 15px;
  color: #202020;
`;

const SubHeading = styled.p`
  text-align: center;
  max-width: 650px;
  margin: 0 auto 80px auto;
  color: #555;
`;

const Layout = styled.div`
  display: flex;
  gap: 40px;

  @media (max-width: 950px) {
    flex-direction: column;
  }
`;

// SIDEBAR ---------------------------------
const Sidebar = styled.div`
  width: 280px;
  background: #fff;
  padding: 25px;
  border-radius: 16px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.07);
  position: relative;

  @media (max-width: 950px) {
    width: 100%;
  }
`;

const SidebarInner = styled.div`
  position: relative;
`;

const MenuItem = styled.div<{ active: boolean }>`
  padding: 14px 18px;
  border-radius: 10px;
  cursor: pointer;
  margin-bottom: 8px;
  font-weight: 600;
  transition: 0.25s;
  background: ${({ active }) => (active ? "#0b5cff" : "transparent")};
  color: ${({ active }) => (active ? "white" : "#333")};

  &:hover {
    background: ${({ active }) => (active ? "#0b5cff" : "#eef2ff")};
  }
`;

const Indicator = styled(motion.div)`
  position: absolute;
  left: 0;
  width: 5px;
  background: #0b5cff;
  border-radius: 6px;
`;

// CONTENT AREA -----------------------------
const ContentBox = styled.div`
  flex: 1;
  background: #fff;
  padding: 40px;
  border-radius: 16px;
  position: relative;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.07);
`;

const Title = styled.h3`
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 15px;
`;

const Desc = styled.p`
  color: #555;
  line-height: 1.6;
`;

const LearnMore = styled.button`
  margin-top: 25px;
  padding: 12px 32px;
  border-radius: 8px;
  border: none;
  background: #0b5cff;
  color: white;
  cursor: pointer;
  transition: 0.25s;

  &:hover {
    background: #0044cc;
  }
`;

const ImageWrap = styled.div`
  flex: 1.1;
  display: flex;
  justify-content: center;
  align-items: center;

  @media (max-width: 950px) {
    order: -1;
  }
`;

const Photo = styled.img`
  width: 95%;
  border-radius: 14px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  user-select: none;

  @media (max-width: 950px) {
    width: 100%;
  }
`;

// -------------------------------------------
// MAIN COMPONENT
// -------------------------------------------
export default function Industries() {
  const [index, setIndex] = useState(0);
  const current = industries[index];

  // Perfect indicator using real measurement
  const menuRefs = useRef<(HTMLDivElement | null)[]>([]);
  const indicatorRef = useRef<HTMLDivElement | null>(null);

  const [indicatorPos, setIndicatorPos] = useState({ top: 0, height: 48 });

  useEffect(() => {
    const el = menuRefs.current[index];
    if (el) {
      const { offsetTop, offsetHeight } = el;
      setIndicatorPos({ top: offsetTop, height: offsetHeight });
    }
  }, [index]);

  // AUTOPLAY WITH HOVER / TOUCH STOP
  const layoutRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const slider = layoutRef.current;
    if (!slider) return;

    let isHovered = false;
    let isTouching = false;
    let autoplayTimer: any = null;

    const startAutoplay = () => {
      if (autoplayTimer) clearInterval(autoplayTimer);
      autoplayTimer = setInterval(() => {
        if (isHovered || isTouching) return;
        setIndex((prev) => (prev + 1) % industries.length);
      }, 3500);
    };

    const stopAutoplay = () => autoplayTimer && clearInterval(autoplayTimer);

    const onMouseEnter = () => {
      isHovered = true;
      stopAutoplay();
    };

    const onMouseLeave = () => {
      isHovered = false;
      startAutoplay();
    };

    const onTouchStart = () => {
      isTouching = true;
      stopAutoplay();
    };

    const onTouchEnd = () => {
      isTouching = false;
      startAutoplay();
    };

    slider.addEventListener("mouseenter", onMouseEnter);
    slider.addEventListener("mouseleave", onMouseLeave);
    slider.addEventListener("touchstart", onTouchStart);
    slider.addEventListener("touchend", onTouchEnd);

    startAutoplay();

    return () => {
      stopAutoplay();
      slider.removeEventListener("mouseenter", onMouseEnter);
      slider.removeEventListener("mouseleave", onMouseLeave);
      slider.removeEventListener("touchstart", onTouchStart);
      slider.removeEventListener("touchend", onTouchEnd);
    };
  }, []);

  // TOUCH SWIPE
  const touchStartX = useRef(0);

  const onTouchStartContent = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEndContent = (e: React.TouchEvent) => {
    const delta = e.changedTouches[0].clientX - touchStartX.current;

    if (delta > 70) {
      setIndex((prev) => (prev - 1 + industries.length) % industries.length);
    } else if (delta < -70) {
      setIndex((prev) => (prev + 1) % industries.length);
    }
  };

  return (
    <Wrapper>
      <Container>
        <Heading>Industries We Serve</Heading>
        <SubHeading>
          We apply deep industry-specific knowledge to build scalable,
          high-performance digital products.
        </SubHeading>

        <Layout
          ref={layoutRef}
          onTouchStart={onTouchStartContent}
          onTouchEnd={onTouchEndContent}
        >
          {/* SIDEBAR */}
          <Sidebar>
            <SidebarInner>
              <Indicator
                ref={indicatorRef}
                layout
                animate={{
                  top: indicatorPos.top,
                  height: indicatorPos.height,
                }}
                transition={{ duration: 0.25 }}
              />

              {industries.map((item, i) => (
                <MenuItem
                  key={i}
                  active={i === index}
                  onClick={() => setIndex(i)}
                  ref={(el) => (menuRefs.current[i] = el)}
                >
                  {item.name}
                </MenuItem>
              ))}
            </SidebarInner>
          </Sidebar>

          {/* IMAGE SLIDER */}
          <ImageWrap>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.img}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              >
                <Photo src={current.img} alt={current.name} draggable="false" />
              </motion.div>
            </AnimatePresence>
          </ImageWrap>

          {/* CONTENT BOX */}
          <ContentBox>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.name}
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -35 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              >
                <Title>{current.name}</Title>
                <Desc>{current.desc}</Desc>
                <LearnMore>Learn More</LearnMore>
              </motion.div>
            </AnimatePresence>
          </ContentBox>
        </Layout>
      </Container>
    </Wrapper>
  );
}
