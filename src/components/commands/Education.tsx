import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  margin-top: 0.25rem;
  margin-bottom: 0.75rem;
`;

const Item = styled.div`
  margin-bottom: 0.75rem;

  .title {
    font-weight: 700;
    margin-bottom: 0.25rem;
    color: ${({ theme }) => theme.colors.primary};
  }

  .institution {
    color: ${({ theme }) => theme.colors.text[200]};
    margin-bottom: 0.15rem;
  }

  .meta {
    color: ${({ theme }) => theme.colors.secondary};
    font-size: 0.9rem;
  }
`;

const Education: React.FC = () => {
  return (
    <Container data-testid="education">
      <Item>
        <div className="title">Bachelor of Science (BSc) – Computer Science</div>
        <div className="institution">SAFI Institute of Advanced Study (SIAS)</div>
        <div className="meta">Kerala, India | Graduated: November 2024</div>
      </Item>
    </Container>
  );
};

export default Education;
