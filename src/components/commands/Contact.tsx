import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  margin-top: 0.25rem;
  margin-bottom: 0.75rem;
  max-width: 680px;
`;

const ContactList = styled.div`
  margin: 0.5rem 0;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  margin: 0.45rem 0;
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

const Availability = styled.div`
  margin-top: 0.9rem;
  color: ${({ theme }) => theme.colors.text[200]};
  line-height: 1.5rem;
`;

const Contact: React.FC = () => {
  const contacts = [
    {
      label: "Location",
      value: "Barka, Oman",
      link: null
    },
    {
      label: "Email",
      value: "hi@naswih.com",
      link: "mailto:hi@naswih.com"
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
      value: "naswih.com",
      link: "https://naswih.com"
    },
    {
      label: "Resume",
      value: "Download PDF",
      link: "https://docs.google.com/document/d/1VzuMSxsDxiYRBxHFXKxJvgJrHWAYMdF86edz10goLEc/export?format=pdf"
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
      <Availability>
        Open to IT Support, Network Engineering, Systems Administration, and Infrastructure
        opportunities internationally.
      </Availability>
    </Container>
  );
};

export default Contact;
