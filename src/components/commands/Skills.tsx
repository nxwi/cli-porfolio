import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  margin-top: 0.25rem;
  margin-bottom: 0.75rem;
`;

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1.25rem;
  margin: 0.75rem 0;
`;

const CategoryBox = styled.div`
  margin-bottom: 0.5rem;
`;

const CategoryTitle = styled.h3`
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: 0.5rem;
  font-size: 1.05rem;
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
      "TCP/IP",
      "DNS",
      "DHCP",
      "VLANs",
      "STP",
      "VPN (IPsec/SSL)",
      "Routing",
      "SNMP",
      "Wi-Fi (802.11)",
      "Structured Cabling"
    ],
    "Networking & Security": [
      "Cisco Routers & Switches",
      "Aruba",
      "Ubiquiti",
      "Fortinet",
      "Sophos",
      "TP-Link Omada"
    ],
    "Systems & Support": [
      "Windows",
      "macOS",
      "Linux (CLI)",
      "AnyDesk",
      "Windows Remote Desktop",
      "PuTTY"
    ],
    "Retail IT & Infrastructure": [
      "POS Systems",
      "LS Retail",
      "SAP",
      "Microsoft Dynamics NAV",
      "CCTV & IP Cameras",
      "NVR/DVR (Honeywell, Dahua)",
      "Printers & Peripheral Devices"
    ],
    "Tools & Automation": [
      "Python (Scripting)",
      "Git",
      "Cisco Packet Tracer"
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
