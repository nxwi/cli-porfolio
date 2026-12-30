import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  margin-top: 0.25rem;
  margin-bottom: 0.75rem;
`;

const Title = styled.div`
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
`;

const Meta = styled.div`
  color: ${({ theme }) => theme.colors.text[200]};
  margin-bottom: 0.75rem;
`;

const Link = styled.a`
  color: inherit;
`;

const Certifications: React.FC = () => (
  <Container data-testid="certifications">
    <Title>Data Science: ML, AI, Power BI &amp; AWS</Title>
    <Meta>Luminar Technolab | May 2024</Meta>
    <Title>Python (Basic)</Title>
    <Meta>
      HackerRank | October 2023 |{' '}
      <Link href="https://www.hackerrank.com/certificates/b56fa98c9352" target="_blank" rel="noopener noreferrer">
        View certificate
      </Link>
    </Meta>
  </Container>
);

export default Certifications;
