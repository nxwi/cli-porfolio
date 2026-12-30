import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  margin-top: 0.25rem;
  margin-bottom: 0.75rem;
  max-width: 720px;
`;

const Title = styled.div`
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
`;

const Meta = styled.div`
  color: ${({ theme }) => theme.colors.text[200]};
  margin-bottom: 0.75rem;
`;

const roles = [
  { title: 'Convener — TECHSIAS', period: 'May 2022 – August 2023', note: 'Ran technical events and hackathons; grew the community by 20%.' },
  { title: 'Chief Technology Officer — IEDC SIAS', period: 'March 2022 – August 2023', note: 'Guided student ventures and IoT projects.' },
  { title: 'Creative Lead — TinkerHub SIAS', period: 'May 2021 – May 2022', note: 'Led creative direction and content.' },
  { title: 'Technical Lead — TECHSIAS', period: 'January 2021 – May 2022', note: 'Supported members with technical projects.' },
];

const Leadership: React.FC = () => (
  <Container data-testid="leadership">
    {roles.map(({ title, period, note }) => (
      <div key={title}>
        <Title>{title}</Title>
        <Meta>
          {period}
          <br />
          {note}
        </Meta>
      </div>
    ))}
  </Container>
);

export default Leadership;
