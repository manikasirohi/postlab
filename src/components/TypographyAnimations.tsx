
import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const Section = styled.section`
  padding: 4rem 2rem;
  text-align: center;
  background-color: #f9f9f9;
  font-family: 'Arial', sans-serif;

  @media (max-width: 768px) {
    padding: 3rem 1rem;
  }
`;

const Heading = styled.h1`
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 2rem;
  color: #222;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const Paragraph = styled.p`
  font-size: 1.125rem;
  line-height: 1.6;
  color: #555;
  max-width: 700px;
  margin: 0 auto;

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const childVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const TypographyAnimations: React.FC = () => {
  const headingText = "Welcome to Post Labs";
  const paragraphText = "We craft innovative digital experiences with precision, performance, and purpose.";

  return (
    <Section>
      <Heading>
        {headingText.split('').map((char, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: index * 0.05 }}
            style={{ display: 'inline-block' }}
          >
            {char}
          </motion.span>
        ))}
      </Heading>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {paragraphText.split(' ').map((word, index) => (
          <motion.span
            key={index}
            variants={childVariants}
            style={{ marginRight: '0.5rem', display: 'inline-block' }}
          >
            {word}
          </motion.span>
        ))}
      </motion.div>
    </Section>
  );
};

export default TypographyAnimations;
