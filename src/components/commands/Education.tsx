import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  margin-top: 0.25rem;
  margin-bottom: 0.75rem;
`;

const Header = styled.div`
  margin-bottom: 0.75rem;
`;

const Item = styled.div`
  margin-bottom: 1rem;

  .title {
    font-weight: 700;
    margin-bottom: 0.275rem;
    color: ${({ theme }) => theme.colors.primary};
  }

  .desc {
    color: ${({ theme }) => theme.colors.text[200]};
  }
`;

const Education: React.FC = () => {
  const educationList = [
    {
      title: "Bachelor of Science - Computer Science",
      desc: "SAFI Institute of Advanced Study"
    },
    {
      title: "Additional Study & Labs",
      desc: "Data Science, Microsoft Azure Administration (AZ-104 preparation), Linux Server Administration, Networking & Infrastructure Labs"
    }
  ];
  return (
    <Container data-testid="education">
      <Header>Here is my education background!</Header>
      {educationList.map(({ title, desc }) => (
        <Item key={title}>
          <div className="title">{title}</div>
          <div className="desc">{desc}</div>
        </Item>
      ))}
    </Container>
  );
};

export default Education;
