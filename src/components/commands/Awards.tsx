import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  margin-top: 0.25rem;
  margin-bottom: 0.75rem;
`;

const Header = styled.div`
  color: ${({ theme }) => theme.colors.primary};
  font-weight: 700;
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
  return (
    <Container data-testid="awards">
      <Header>2× Meta Spark AR Effects Awards Winner</Header>
      <List>
        <Item>Meta Spark Playtime AR Effects Winner (May 2022)</Item>
        <Item>Meta Spark Worlds AR Effects Winner (July 2022)</Item>
      </List>
    </Container>
  );
};

export default Awards;
