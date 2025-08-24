
import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';

const Overlay = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: #0f0f0f;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
`;

const Logo = styled(motion.h1)`
  font-size: 2.5rem;
  color: white;
  font-weight: bold;
`;

const PageLoadAnimations: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2000); // Duration of the animation

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <Overlay
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        >
          <Logo
            initial={{ scale: 1 }}
            animate={{ scale: 0.8 }}
            transition={{ duration: 1 }}
          >
            Post Labs
          </Logo>
        </Overlay>
      )}
    </AnimatePresence>
  );
};

export default PageLoadAnimations;
