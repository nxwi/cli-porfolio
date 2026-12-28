import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  margin-top: 0.25rem;
  margin-bottom: 0.75rem;
`;

const Section = styled.div`
  margin-bottom: 0.875rem;
`;

const Title = styled.div`
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: 0.25rem;
`;

const List = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const Item = styled.li`
  color: ${({ theme }) => theme.colors.text[200]};
  margin: 0.2rem 0;
  display: flex;
  align-items: center;

  &:before {
    content: ">";
    color: ${({ theme }) => theme.colors.secondary};
    margin-right: 0.5rem;
    font-weight: bold;
  }
`;

const Note = styled.div`
  margin-top: 0.5rem;
  color: ${({ theme }) => theme.colors.text[300]};
  font-size: 0.9rem;
`;

const Learning: React.FC = () => {
  return (
    <Container data-testid="learning">
      <Section>
        <Title>In Progress</Title>
        <List>
          <Item>Microsoft Azure Administrator (AZ-104) preparation</Item>
        </List>
      </Section>
      <Section>
        <Title>Currently Exploring</Title>
        <List>
          <Item>Linux Server Administration</Item>
          <Item>Cloud Infrastructure</Item>
          <Item>Network Security</Item>
          <Item>DevOps Fundamentals</Item>
          <Item>Infrastructure Automation</Item>
        </List>
      </Section>
      <Note>
        Note: These are active learning and lab exploration areas, not completed certifications.
      </Note>
    </Container>
  );
};

export default Learning;
