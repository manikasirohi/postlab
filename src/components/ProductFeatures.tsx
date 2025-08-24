import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const Section = styled.section`
  padding: 4rem 2rem;
  background: #f9f9f9;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
`;

const Card = styled(motion.div)`
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  &:hover {
    transform: translateY(-5px);
  }
`;

const Image = styled.img`
  width: 100%;
  height: 180px;
  object-fit: cover;
`;

const Content = styled.div`
  padding: 1rem;
`;

const Title = styled.h3`
  margin: 0;
  font-size: 1.25rem;
`;

const Description = styled.p`
  margin-top: 0.5rem;
  font-size: 0.95rem;
`;

const ProductFeatures = () => (
  <Section>
    <Grid>
      <Card initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
        <Image
          src="https://images.unsplash.com/photo-1581091870622-1e7b9f1d3d5b?auto=format&fit=crop&w=800&q=80"
          alt="Feature 1"
        />
        <Content>
          <Title>Feature One</Title>
          <Description>Discover the power of seamless integration.</Description>
        </Content>
      </Card>
      <Card initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
        <Image
          src="https://images.unsplash.com/photo-1581090700227-1c1e7f1d3d5b?auto=format&fit=crop&w=800&q=80"
          alt="Feature 2"
        />
        <Content>
          <Title>Feature Two</Title>
          <Description>Experience unmatched performance and speed.</Description>
        </Content>
      </Card>
      <Card initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
        <Image
          src="https://images.unsplash.com/photo-1581090700227-1c1e7f1d3d5b?auto=format&fit=crop&w=800&q=80"
          alt="Feature 3"
        />
        <Content>
          <Title>Feature Three</Title>
          <Description>Empower your workflow with smart tools.</Description>
        </Content>
      </Card>
    </Grid>
  </Section>
);

export default ProductFeatures;
