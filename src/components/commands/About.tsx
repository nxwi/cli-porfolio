import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  margin-top: 0.25rem;
  margin-bottom: 0.75rem;
  max-width: 680px;

  p {
    margin-top: 0.5rem;
    line-height: 1.55rem;
    color: ${({ theme }) => theme.colors.text[200]};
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
        Hi, I&apos;m <BoldSpan>Naswih Abdurahiman</BoldSpan>, an{' '}
        <BoldSpan>IT Support &amp; Infrastructure Engineer</BoldSpan> based in Oman.
      </p>
      <p>
        I have <BoldSpan>3+ years of experience</BoldSpan> in IT infrastructure, network deployment,
        systems support, and troubleshooting across retail, healthcare, hospitality, and education
        environments.
      </p>
      <p>
        Currently working at <BoldSpan>Nesto Group</BoldSpan>, where I manage store IT operations,
        including networking, Aruba Wi-Fi, POS systems, CCTV, and business-critical infrastructure.
      </p>
      <p>
        Outside work, I&apos;m exploring Microsoft Azure, Linux server administration, and
        infrastructure automation.
      </p>
      <p>
        I enjoy troubleshooting complex problems, understanding how systems work, and building
        practical solutions.
      </p>
      <p>
        <BoldSpan>Languages:</BoldSpan> English (full professional), Malayalam (native), Arabic
        (elementary).
      </p>
    </Container>
  );
};

export default About;
