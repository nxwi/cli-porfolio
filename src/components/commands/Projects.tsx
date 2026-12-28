import React, { useEffect } from 'react';
import styled from 'styled-components';

const Container = styled.div`
  margin-top: 0.25rem;
  margin-bottom: 0.75rem;
`;

const Intro = styled.div`
  margin-top: 0.5rem;
  margin-bottom: 1rem;
  line-height: 1.5rem;
`;

const ProjectItem = styled.div`
  margin-top: 0.5rem;
  margin-bottom: 0.875rem;
`;

const Title = styled.div`
  font-weight: 700;
  margin-bottom: 0.25rem;
  color: ${({ theme }) => theme.colors.primary};
`;

const Desc = styled.div`
  color: ${({ theme }) => theme.colors.text[200]};
  text-align: justify;
  line-height: 1.5rem;
  max-width: 600px;
`;

const Usage = styled.div<{ marginY?: boolean }>`
  margin-top: ${({ marginY }) => (marginY ? '0.75rem' : '0.25rem')};
  margin-bottom: 0.75rem;
  line-height: 1.5rem;
  color: ${({ theme }) => theme.colors.secondary};
`;

export interface Project {
  id: number;
  title: string;
  desc: string;
  url: string;
}

export const projectsList: Project[] = [
  {
    id: 1,
    title: "Hotel Network Infrastructure",
    desc: "LAN/WAN deployment and network infrastructure supporting 500+ users and 200+ devices, featuring Cisco CBS 350 switching, structured cabling, IP surveillance, and IP telephony.",
    url: "https://naswih.netlify.app"
  },
  {
    id: 2,
    title: "Hospital Infrastructure Deployment",
    desc: "Multi-floor infrastructure deployment across six floors and two basement levels, covering network cabling, CCTV (Honeywell NVR), Wi-Fi, nurse call, and communication systems.",
    url: "https://naswih.netlify.app"
  },
  {
    id: 3,
    title: "Retail Network Management",
    desc: "Aruba access point and Wi-Fi administration, SSID configuration, staff/user access restrictions, MAC address filtering, and multi-location store network troubleshooting.",
    url: "https://naswih.netlify.app"
  },
  {
    id: 4,
    title: "Network & IT Operations Automation",
    desc: "Python and scripting experiments for IT operations, exploring practical ways to automate repetitive administrative and troubleshooting tasks.",
    url: "https://github.com/nxwi"
  },
  {
    id: 5,
    title: "Personal Web & Terminal Portfolio",
    desc: "Building and maintaining personal web projects including this interactive terminal-inspired portfolio built with React and TypeScript.",
    url: "https://github.com/nxwi/cli-porfolio"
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
      if (project) {
        window.open(project.url, '_blank');
      }
    }
  }, [args]);

  const hasInvalidArgs = args.length > 0 && (args[0] !== 'go' || args.length !== 2 || isNaN(parseInt(args[1], 10)) || !projectsList.some(p => p.id === parseInt(args[1], 10)));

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
    return (
      <Container>
        Opening project {id} ({project?.title})...
      </Container>
    );
  }

  return (
    <Container data-testid="projects">
      <Intro>
        Talk is cheap. Show me the code? I got you. <br />
        Here are some of my projects you shouldn't miss:
      </Intro>
      {projectsList.map(({ id, title, desc }) => (
        <ProjectItem key={id}>
          <Title>{id}. {title}</Title>
          <Desc>{desc}</Desc>
        </ProjectItem>
      ))}
      <Usage marginY>
        Usage: projects go &lt;project-no&gt; <br />
        eg: projects go 4
      </Usage>
    </Container>
  );
};

export default Projects;
