import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  margin-top: 0.25rem;
  margin-bottom: 0.75rem;
`;

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
  margin: 1rem 0;
`;

const CategoryBox = styled.div`
  margin-bottom: 1rem;
`;

const CategoryTitle = styled.h3`
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: 0.5rem;
  font-size: 1.1rem;
`;

const SkillList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const SkillItem = styled.li`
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

const Skills: React.FC = () => {
  const skillsData = {
    Networking: [
      "TCP/IP, VLANs, DHCP, DNS",
      "LAN/WAN Deployment",
      "Wireless & Wi-Fi Administration",
      "Network Troubleshooting"
    ],
    "Network Security": [
      "Fortinet & Sophos",
      "Firewall Policies",
      "MAC Address Filtering",
      "Network Access Restrictions"
    ],
    "Network Infrastructure": [
      "Cisco, Aruba, TP-Link Omada",
      "Structured Cabling",
      "Deployment & Maintenance"
    ],
    Systems: [
      "Windows & Windows Server",
      "Active Directory",
      "Linux (learning & lab practice)"
    ],
    "IT Support & Business": [
      "POS Systems & LS Retail",
      "SAP & Dynamics NAV",
      "Printers, Scales & Price Checkers",
      "CCTV & NVR Systems",
      "Remote & On-site Support"
    ],
    "Cloud, Automation & Tools": [
      "Microsoft Azure (AZ-104 prep)",
      "Python, PowerShell & Batch",
      "AnyDesk & Windows RDP",
      "Git & GitHub"
    ]
  };

  return (
    <Container data-testid="skills">
      <SkillsGrid>
        {Object.entries(skillsData).map(([category, skills]) => (
          <CategoryBox key={category}>
            <CategoryTitle>{category}</CategoryTitle>
            <SkillList>
              {skills.map(skill => (
                <SkillItem key={skill}>{skill}</SkillItem>
              ))}
            </SkillList>
          </CategoryBox>
        ))}
      </SkillsGrid>
    </Container>
  );
};

export default Skills;
