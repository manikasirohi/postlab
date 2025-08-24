
import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const FooterContainer = styled.footer`
  padding: 2rem;
  background-color: #111;
  color: white;
  text-align: center;
`;

const FooterLinks = styled.div`
  margin-top: 1rem;
  display: flex;
  justify-content: center;
  gap: 1.5rem;
`;

const FooterLink = styled(motion.a)`
  color: white;
  text-decoration: none;
  font-weight: 500;
`;

function Footer() {
  return (
    <FooterContainer>
      <div>© 2024 Post Labs</div>
      <FooterLinks>
        <FooterLink
          href="#"
          whileHover={{ scale: 1.1, color: '#00bfff' }}
        >
          Home
        </FooterLink>
        <FooterLink
          href="#"
          whileHover={{ scale: 1.1, color: '#00bfff' }}
        >
          Features
        </FooterLink>
        <FooterLink
          href="#"
          whileHover={{ scale: 1.1, color: '#00bfff' }}
        >
          Contact
        </FooterLink>
      </FooterLinks>
    </FooterContainer>
  );
}

export default Footer;
