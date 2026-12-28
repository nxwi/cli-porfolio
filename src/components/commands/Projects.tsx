import React, { useEffect } from 'react';
import styled from 'styled-components';

const Container = styled.div`
  margin-top: 0.25rem;
  margin-bottom: 0.75rem;
  max-width: 720px;
`;

const Intro = styled.div`
  margin-top: 0.25rem;
  margin-bottom: 1rem;
  line-height: 1.5rem;
  color: ${({ theme }) => theme.colors.text[200]};
`;

const ProjectItem = styled.div`
  margin-bottom: 1.25rem;
`;

const Title = styled.div`
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
`;

const Env = styled.div`
  color: ${({ theme }) => theme.colors.secondary};
  font-size: 0.9rem;
  margin-top: 0.15rem;
  margin-bottom: 0.3rem;
`;

const DetailLine = styled.div`
  color: ${({ theme }) => theme.colors.text[200]};
  line-height: 1.45rem;
  margin: 0.15rem 0;
`;

const FieldLabel = styled.span`
  color: ${({ theme }) => theme.colors.text[100]};
  font-weight: 700;
`;

const SubLinkList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0.35rem 0 0 0;
`;

const SubLinkItem = styled.li`
  color: ${({ theme }) => theme.colors.text[200]};
  margin: 0.25rem 0;
  line-height: 1.45rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;

  &:before {
    content: ">";
    color: ${({ theme }) => theme.colors.secondary};
    margin-right: 0.25rem;
    font-weight: bold;
  }
`;

const ExtLink = styled.a`
  color: ${({ theme }) => theme.colors.primary};
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

const Usage = styled.div<{ marginY?: boolean }>`
  margin-top: ${({ marginY }) => (marginY ? '0.75rem' : '0.25rem')};
  margin-bottom: 0.75rem;
  line-height: 1.5rem;
  color: ${({ theme }) => theme.colors.secondary};
`;

export interface ProjectLink {
  label: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface Project {
  id: number;
  title: string;
  environment: string;
  desc: string;
  responsibilities: string;
  tech: string;
  url?: string;
  links?: ProjectLink[];
}

export const projectsList: Project[] = [
  {
    id: 1,
    title: "Hotel Network Infrastructure",
    environment: "Westway Hotel (Codepro Systems Pvt Ltd.)",
    desc: "LAN/WAN network infrastructure deployment supporting 500+ users and 200+ devices.",
    responsibilities:
      "Structured cabling, deployment coordination, switch installation, IP surveillance, and IP telephony setup.",
    tech: "Cisco CBS 350 Switches, LAN/WAN, Structured Cabling, Honeywell NVR, IP Surveillance, IP Telephony"
  },
  {
    id: 2,
    title: "Hospital Infrastructure Deployment",
    environment: "Iqraa Hospital, Calicut (Codepro Systems Pvt Ltd.)",
    desc: "Multi-floor IT and low-voltage infrastructure deployment across six floors and two basement levels.",
    responsibilities:
      "Coordinated a team of 10 workers for structured cabling, CCTV, Wi-Fi, speakers, nurse-call systems, and display installations.",
    tech: "Structured Cabling, Honeywell NVR & IP Cameras, Wi-Fi, Nurse-Call Systems, Public Address & Displays"
  },
  {
    id: 3,
    title: "Retail IT Infrastructure",
    environment: "Nesto Group — Oman",
    desc: "Daily store IT operations, multi-store remote support, and business-critical retail infrastructure.",
    responsibilities:
      "Aruba wireless administration (SSIDs & MAC filtering), POS and peripheral support, CCTV monitoring, and remote store support.",
    tech: "Aruba APs, POS Systems, LS Retail, SAP, Microsoft Dynamics NAV, AnyDesk, Windows RDP, CCTV"
  },
  {
    id: 4,
    title: "Personal Web Projects",
    environment: "Personal / Open Source",
    desc: "Selected personal web applications built and deployed with modern frontend tooling.",
    responsibilities: "Design, frontend development, domain configuration, and static deployment.",
    tech: "React, TypeScript, Vite, HTML/CSS, Git, Cloudflare",
    url: "https://github.com/nxwi",
    links: [
      {
        label: "Personal Portfolio",
        liveUrl: "https://naswih.com",
        repoUrl: "https://github.com/nxwi/nxwi"
      },
      {
        label: "Wedding Invitation Website",
        liveUrl: "https://ashiqa-nihal-nikkah-invitation.naswih.com",
        repoUrl: "https://github.com/nxwi/nikkah-ashiqa"
      },
      {
        label: "Terminal-Based Portfolio",
        liveUrl: "https://cli.naswih.com",
        repoUrl: "https://github.com/nxwi/cli-porfolio"
      }
    ]
  }
];

interface ProjectsProps {
  args: string[];
}

const Projects: React.FC<ProjectsProps> = ({ args }) => {
  useEffect(() => {
    if (args.length === 2 && args[0] === 'go') {
      const id = parseInt(args[1], 10);
      const project = projectsList.find(p => p.id === id);
      if (project?.url) {
        window.open(project.url, '_blank');
      }
    }
  }, [args]);

  const hasInvalidArgs =
    args.length > 0 &&
    (args[0] !== 'go' ||
      args.length !== 2 ||
      isNaN(parseInt(args[1], 10)) ||
      !projectsList.some(p => p.id === parseInt(args[1], 10)));

  if (hasInvalidArgs) {
    return (
      <Usage data-testid="projects-invalid-arg">
        Usage: projects go &lt;project-no&gt; <br />
        eg: projects go 4
      </Usage>
    );
  }

  if (args.length === 2 && args[0] === 'go') {
    const id = parseInt(args[1], 10);
    const project = projectsList.find(p => p.id === id);
    if (!project?.url) {
      return (
        <Container>
          Project {id} ({project?.title}) is an on-site infrastructure deployment and does not have a public repository.
        </Container>
      );
    }
    return (
      <Container>
        Opening {project.title}:{' '}
        <ExtLink href={project.url} target="_blank" rel="noopener noreferrer">
          {project.url}
        </ExtLink>
      </Container>
    );
  }

  return (
    <Container data-testid="projects">
      <Intro>
        Selected infrastructure deployments and personal web projects:
      </Intro>
      {projectsList.map(({ id, title, environment, desc, responsibilities, tech, links }) => (
        <ProjectItem key={id}>
          <Title>
            {id}. {title}
          </Title>
          <Env>Environment: {environment}</Env>
          <DetailLine>{desc}</DetailLine>
          <DetailLine>
            <FieldLabel>Responsibilities:</FieldLabel> {responsibilities}
          </DetailLine>
          <DetailLine>
            <FieldLabel>Technologies:</FieldLabel> {tech}
          </DetailLine>
          {links && (
            <SubLinkList>
              {links.map(item => (
                <SubLinkItem key={item.label}>
                  <span>{item.label}:</span>
                  {item.liveUrl && (
                    <ExtLink href={item.liveUrl} target="_blank" rel="noopener noreferrer">
                      Live
                    </ExtLink>
                  )}
                  {item.liveUrl && item.repoUrl && <span>|</span>}
                  {item.repoUrl && (
                    <ExtLink href={item.repoUrl} target="_blank" rel="noopener noreferrer">
                      GitHub
                    </ExtLink>
                  )}
                </SubLinkItem>
              ))}
            </SubLinkList>
          )}
        </ProjectItem>
      ))}
      <Usage marginY>
        Tip: Click any link above, or run &quot;projects go 4&quot; to open GitHub.
      </Usage>
    </Container>
  );
};

export default Projects;
