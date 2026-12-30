import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  margin-top: 0.25rem;
  margin-bottom: 0.75rem;
  max-width: 720px;
`;

const RoleItem = styled.div`
  margin-bottom: 1.25rem;
`;

const RoleHeader = styled.div`
  margin-bottom: 0.35rem;
`;

const RoleTitle = styled.div`
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
`;

const RoleMeta = styled.div`
  color: ${({ theme }) => theme.colors.secondary};
  font-size: 0.9rem;
  margin-top: 0.15rem;
`;

const BulletList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const Bullet = styled.li`
  color: ${({ theme }) => theme.colors.text[200]};
  margin: 0.25rem 0;
  line-height: 1.45rem;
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
      position: "IT Support Engineer",
      company: "Nesto Group",
      location: "Oman",
      duration: "March 2026 – Present",
      bullets: [
        "Manage daily IT operations, supporting POS terminals, computers, printers, weighing scales, price checkers, CCTV, and network infrastructure.",
        "Configure and maintain Aruba 505 wireless access points, including SSIDs, MAC filtering, and staff network access.",
        "Troubleshoot network connectivity and Wi-Fi coverage issues.",
        "Monitor server jobs for price updates and transaction transfers to head office.",
        "Support POS updates and troubleshooting.",
        "Provide remote IT support to two additional stores using AnyDesk and Windows Remote Desktop.",
        "Support SAP, LS Retail, and Microsoft Dynamics NAV, handling basic application issues and troubleshooting."
      ]
    },
    {
      position: "Technical Support Engineer",
      company: "Codepro Systems Pvt Ltd.",
      location: "Kozhikode, India",
      duration: "October 2024 – July 2025",
      bullets: [
        "Supported network infrastructure deployments across healthcare, hospitality, and education environments serving 2,000+ users and devices.",
        "Installed network equipment, racks, structured cabling, Ethernet terminations, PCs, and operating systems.",
        "Installed Cisco switches, routers, and wireless access points, working alongside network engineers on configuration.",
        "Coordinated a team of 10 workers during a hospital infrastructure deployment across six floors and two basement levels.",
        "Worked on networking, CCTV, Wi-Fi, speakers, nurse-call systems, and display infrastructure.",
        "Installed and configured Honeywell IP cameras and NVR systems, including IP addressing, recording schedules, and remote access.",
        "Performed site surveys and troubleshooting."
      ]
    },
    {
      position: "Technical Support Consultant",
      company: "Tachyon Web Technologies LLP",
      location: "Kozhikode, India",
      duration: "March 2023 – October 2024",
      bullets: [
        "Resolved 85% of technical issues at first contact.",
        "Supported clients across the UK, UAE, and India.",
        "Troubleshot software, operating system, and installation issues across Windows, macOS, and Linux.",
        "Provided remote technical support and explained solutions to non-technical users."
      ]
    }
  ];

  return (
    <Container data-testid="experience">
      {experiences.map(({ position, company, location, duration, bullets }) => (
        <RoleItem key={`${company}-${duration}`}>
          <RoleHeader>
            <RoleTitle>{position} — {company}</RoleTitle>
            <RoleMeta>{location} | {duration}</RoleMeta>
          </RoleHeader>
          <BulletList>
            {bullets.map((b, idx) => (
              <Bullet key={idx}>{b}</Bullet>
            ))}
          </BulletList>
        </RoleItem>
      ))}
    </Container>
  );
};

export default Experience;
