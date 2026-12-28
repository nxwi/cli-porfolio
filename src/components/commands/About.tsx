import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  margin-top: 0.25rem;
  margin-bottom: 0.75rem;
  p {
    margin-top: 0.5rem;
    line-height: 1.5rem;
  }
`;

const BoldSpan = styled.span`
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
`;

const About: React.FC = () => {
  return (
    <Container data-testid="about">
      <p>
        Hi! I&apos;m <BoldSpan>Naswih Abdurahiman</BoldSpan>, an <BoldSpan>IT Support Engineer</BoldSpan> based in Oman.
      </p>
      <p>
        I have <BoldSpan>3+ years of experience</BoldSpan> working across IT infrastructure, network deployment, systems administration, and technical support.
      </p>
      <p>
        I&apos;ve worked on infrastructure projects in hospitality, healthcare, and education, supporting networks, servers, CCTV systems, workstations, and other business-critical technologies.
      </p>
      <p>
        Currently, I&apos;m working in retail IT at <BoldSpan>Nesto, Oman</BoldSpan>, handling day-to-day IT infrastructure operations, network administration, POS systems, CCTV, Wi-Fi, and troubleshooting across multiple locations.
      </p>
      <p>
        I&apos;m exploring <BoldSpan>Microsoft Azure (AZ-104 preparation)</BoldSpan>, Linux server administration, and automation, and I enjoy fixing things and finding better ways to solve technical problems.
      </p>
    </Container>
  );
};

export default About;
