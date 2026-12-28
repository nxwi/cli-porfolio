import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  margin-top: 0.25rem;
  margin-bottom: 0.75rem;
  max-width: 680px;
`;

const Title = styled.div`
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: 0.4rem;
`;

const List = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const Item = styled.li`
  color: ${({ theme }) => theme.colors.text[200]};
  margin: 0.25rem 0;
  line-height: 1.45rem;
  display: flex;
  align-items: flex-start;

  &:before {
    content: ">";
    color: ${({ theme }) => theme.colors.secondary};
    margin-right: 0.5rem;
    font-weight: bold;
  }
`;

const Note = styled.div`
  margin-top: 0.6rem;
  color: ${({ theme }) => theme.colors.text[300]};
  font-size: 0.9rem;
`;

const Learning: React.FC = () => {
  const topics = [
    "Microsoft Azure Administration – Preparing for AZ-104",
    "Linux server administration",
    "Networking and infrastructure labs",
    "Cloud infrastructure fundamentals",
    "Python automation experiments"
  ];

  return (
    <Container data-testid="learning">
      <Title>Ongoing Learning &amp; Skill Development</Title>
      <List>
        {topics.map(topic => (
          <Item key={topic}>{topic}</Item>
        ))}
      </List>
      <Note>
        Note: These are active learning areas and lab practice, not completed certifications.
      </Note>
    </Container>
  );
};

export default Learning;
