
import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const Section = styled.section`
  padding: 4rem 2rem;
  background-image: url('https://images.unsplash.com/photo-1522199710521-72d69614c702?auto=format&fit=crop&w=1600&q=80');
  background-size: cover;
  background-position: center;
  color: white;
  text-align: center;
`;

const Heading = styled(motion.h2)`
  font-size: 2.5rem;
  margin-bottom: 1rem;
`;

const Paragraph = styled(motion.p)`
  font-size: 1.1rem;
  max-width: 600px;
  margin: 0 auto;
`;

const TypographyDemo = () => (
  <Section>
    <Heading
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      Typography That Inspires
    </Heading>
    <Paragraph
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5, duration: 1 }}
    >
      Beautifully animated text that engages your audience and elevates your brand.
    </Paragraph>
  </Section>
);


export default TypographyDemo;
