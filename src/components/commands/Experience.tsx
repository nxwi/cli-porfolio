import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  margin-top: 0.25rem;
  margin-bottom: 0.75rem;
`;

const SectionHeader = styled.div`
  color: ${({ theme }) => theme.colors.secondary};
  font-weight: bold;
  margin-top: 0.75rem;
  margin-bottom: 0.5rem;
`;

const RoleItem = styled.div`
  margin-bottom: 1rem;
`;

const RoleTitle = styled.div`
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: 0.25rem;
`;

const BulletList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const Bullet = styled.li`
  color: ${({ theme }) => theme.colors.text[200]};
  margin: 0.2rem 0;
  line-height: 1.4rem;
  display: flex;
  align-items: flex-start;

  &:before {
    content: ">";
    color: ${({ theme }) => theme.colors.secondary};
    margin-right: 0.5rem;
    font-weight: bold;
  }
`;

const Experience: React.FC = () => {
  const experiences = [
    {
      section: "CURRENT ROLE",
      roles: [
        {
          title: "IT Support — Nesto, Oman",
          bullets: [
            "Managing store IT infrastructure and daily operations.",
            "Maintaining LAN, Wi-Fi, Aruba access points, and firewall policies.",
            "Supporting POS systems, LS Retail, SAP, and Microsoft Dynamics NAV.",
            "Troubleshooting printers, scales, price checkers, and CCTV systems.",
            "Providing remote and on-site support across multiple stores.",
            "Monitoring system operations and coordinating with head office.",
            "Supporting workstations, network devices, and business-critical store systems."
          ]
        }
      ]
    },
    {
      section: "PREVIOUS EXPERIENCE (NETWORK ENGINEERING / TECHNICAL SUPPORT)",
      roles: [
        {
          title: "Westway Hotel",
          bullets: [
            "Worked on LAN/WAN infrastructure supporting 500+ users and 200+ devices.",
            "Worked with Cisco CBS 350 switches and supervised structured cabling work.",
            "Supported Honeywell NVR, IP surveillance systems, and IP telephony infrastructure."
          ]
        },
        {
          title: "Iqraa Hospital, Calicut",
          bullets: [
            "Supported infrastructure deployment across six floors and two basement levels.",
            "Coordinated a team of 10 workers for cabling and infrastructure routes.",
            "Worked on cabling routes for speakers, cameras, Wi-Fi, nurse call systems, and displays.",
            "Worked with Honeywell NVR and fixed-camera configuration."
          ]
        },
        {
          title: "Alfa Agencies",
          bullets: [
            "Installed and maintained CCTV systems.",
            "Performed Ethernet cable termination and structured cabling.",
            "Supported PCs and network devices, and carried out hardware/network maintenance."
          ]
        }
      ]
    }
  ];

  return (
    <Container data-testid="experience">
      {experiences.map(({ section, roles }) => (
        <div key={section}>
          <SectionHeader>{section}</SectionHeader>
          {roles.map(({ title, bullets }) => (
            <RoleItem key={title}>
              <RoleTitle>{title}</RoleTitle>
              <BulletList>
                {bullets.map((b, idx) => (
                  <Bullet key={idx}>{b}</Bullet>
                ))}
              </BulletList>
            </RoleItem>
          ))}
        </div>
      ))}
    </Container>
  );
};

export default Experience;
