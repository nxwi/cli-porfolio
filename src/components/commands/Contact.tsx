import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  margin-top: 0.25rem;
  margin-bottom: 0.75rem;
`;

const ContactList = styled.div`
  margin: 0.5rem 0;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  margin: 0.5rem 0;
`;

const Label = styled.span`
  color: ${({ theme }) => theme.colors.primary};
  margin-right: 1rem;
  min-width: 100px;
  font-weight: bold;
`;

const ValueLink = styled.a`
  color: ${({ theme }) => theme.colors.text[200]};
  text-decoration: none;
  
  &:hover {
    color: ${({ theme }) => theme.colors.secondary};
    text-decoration: underline;
  }
`;

const InfoText = styled.span`
  color: ${({ theme }) => theme.colors.text[200]};
`;

const OpportunitiesBox = styled.div`
  margin-top: 1rem;
  color: ${({ theme }) => theme.colors.text[200]};
  line-height: 1.5rem;
`;

const OpportunitiesTitle = styled.div`
  color: ${({ theme }) => theme.colors.primary};
  font-weight: bold;
  margin-bottom: 0.25rem;
`;

const Contact: React.FC = () => {
  const contacts = [
    {
      label: "Name",
      value: "Naswih Abdurahiman",
      link: null
    },
    {
      label: "Location",
      value: "Oman",
      link: null
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/naswih",
      link: "https://linkedin.com/in/naswih"
    },
    {
      label: "GitHub",
      value: "github.com/nxwi",
      link: "https://github.com/nxwi"
    },
    {
      label: "Portfolio",
      value: "naswih.netlify.app",
      link: "https://naswih.netlify.app"
    }
  ];

  return (
    <Container data-testid="contact">
      <ContactList>
        {contacts.map(({ label, value, link }) => (
          <ContactItem key={label}>
            <Label>{label}:</Label>
            {link ? (
              <ValueLink href={link} target="_blank" rel="noopener noreferrer">
                {value}
              </ValueLink>
            ) : (
              <InfoText>{value}</InfoText>
            )}
          </ContactItem>
        ))}
      </ContactList>
      <OpportunitiesBox>
        <OpportunitiesTitle>Open to Opportunities:</OpportunitiesTitle>
        <div>IT Support • Network Engineering • Systems Administration • IT Infrastructure • Cloud Infrastructure</div>
      </OpportunitiesBox>
    </Container>
  );
};

export default Contact;
