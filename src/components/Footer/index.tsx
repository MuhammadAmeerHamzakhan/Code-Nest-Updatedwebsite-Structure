import { Row, Col } from "antd";
import { SvgIcon } from "../../common/SvgIcon";
import Container from "../../common/Container";

import {
  FooterSection,
  Title,
  NavLink,
  Extra,
  LogoContainer,
  Para,
  Large,
  Chat,
  Empty,
  FooterContainer,
} from "./styles";

const Footer = () => {
  return (
    <>
      <FooterSection>
        <Container>
          <Row justify="space-between">
            <Col lg={10} md={10} sm={12} xs={12}>
              <Title>Contact</Title>
              <Large to="/">Tell us everything</Large>
              <Para>Do you have any question? Feel free to reach out.</Para>
              <a href="mailto:contact@codenest.us.com">
                <Chat>contact@codenest.us.com</Chat>
              </a>
            </Col>

            <Col lg={8} md={8} sm={12} xs={12}>
              <Title>Policy</Title>
              <Large to="/">Application Security</Large>
              <Large to="/">Software Principles</Large>
            </Col>

            <Col lg={6} md={6} sm={12} xs={12}>
              <Empty />
              <Large to="/">Support Center</Large>
              <Large to="/">Customer Support</Large>
            </Col>
          </Row>

          <Row justify="space-between">
            <Col lg={10} md={10} sm={12} xs={12}>
              <Empty />
              <Title>Address</Title>
              <Para>United States</Para>
              <Para>New City, NY</Para>
              <Para>United States, New York</Para>
            </Col>

            <Col lg={8} md={8} sm={12} xs={12}>
              <Title>Company</Title>
              <Large to="/">About</Large>
              <Large to="/">Blog</Large>
              <Large to="/">Press</Large>
              <Large to="/">Careers & Culture</Large>
            </Col>

            <Col lg={6} md={6} sm={12} xs={12} />
          </Row>
        </Container>
      </FooterSection>

      <Extra>
        <Container border={true}>
          <Row
            justify="space-between"
            align="middle"
            style={{ paddingTop: "3rem" }}
          >
            <NavLink to="/">
              <LogoContainer>
                <SvgIcon
                  src="logo.svg"
                  aria-label="homepage"
                  width="101px"
                  height="64px"
                />
              </LogoContainer>
            </NavLink>

            <FooterContainer>
              {/* Icons, but NOT clickable */}
              <SvgIcon src="github.svg" width="25px" height="25px" />
              <SvgIcon src="twitter.svg" width="25px" height="25px" />
              <SvgIcon src="linkedin.svg" width="25px" height="25px" />
              <SvgIcon src="medium.svg" width="25px" height="25px" />
            </FooterContainer>
          </Row>
        </Container>
      </Extra>
    </>
  );
};

export default Footer;
