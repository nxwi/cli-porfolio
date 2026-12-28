import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  margin-top: 0.25rem;
  margin-bottom: 0.75rem;
`;

const Header = styled.div`
  color: ${({ theme }) => theme.colors.primary};
  font-weight: 700;
  margin-bottom: 0.5rem;
`;

const List = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const Item = styled.li`
  color: ${({ theme }) => theme.colors.text[200]};
  margin: 0.25rem 0;
  display: flex;
  align-items: center;

  &:before {
    content: ">";
    color: ${({ theme }) => theme.colors.secondary};
    margin-right: 0.5rem;
    font-weight: bold;
  }
`;

const Awards: React.FC = () => {
  const awards = [
    "Meta Spark Worlds AR Effects Winner",
    "Meta Spark Playtime AR Effects Winner"
  ];

  return (
    <Container data-testid="awards">
      <Header>Awards &amp; Achievements</Header>
      <List>
        {awards.map((award) => (
          <Item key={award}>{award}</Item>
        ))}
      </List>
    </Container>
  );
};

export default Awards;
