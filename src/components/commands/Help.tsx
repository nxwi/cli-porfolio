import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  margin-top: 0.25rem;
  margin-bottom: 0.75rem;
`;

const CmdItem = styled.div`
  margin-bottom: 0.25rem;
`;

const CmdName = styled.span`
  color: ${({ theme }) => theme.colors.primary};
  font-weight: bold;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

const CmdDesc = styled.span`
  color: ${({ theme }) => theme.colors.text[200]};
  margin-bottom: 0.75rem;

  @media (max-width: 550px) {
    display: block;
  }
`;

const KeyboardHelp = styled.div`
  font-size: 0.875rem;
  margin-top: 1rem;

  @media (max-width: 550px) {
    display: none;
  }

  div {
    margin-top: 0.25rem;
    color: ${({ theme }) => theme.colors.text[300]};
  }
`;

function padSpaces(tabCount: number) {
  return "\u00A0".repeat(tabCount * 2);
}

export const commandsList = [
  { cmd: "about", desc: "about Naswih Abdurahiman", tab: 4 },
  { cmd: "awards", desc: "achievements and awards", tab: 3 },
  { cmd: "clear", desc: "clear the terminal", tab: 4 },
  { cmd: "contact", desc: "show contact information", tab: 3 },
  { cmd: "echo", desc: "print out anything", tab: 5 },
  { cmd: "education", desc: "academic background", tab: 2 },
  { cmd: "experience", desc: "work experience", tab: 1 },
  { cmd: "gui", desc: "open main portfolio site", tab: 5 },
  { cmd: "help", desc: "check available commands", tab: 5 },
  { cmd: "history", desc: "view command history", tab: 3 },
  { cmd: "learning", desc: "current learning journey", tab: 2 },
  { cmd: "ls", desc: "list directory contents", tab: 5 },
  { cmd: "projects", desc: "infrastructure & web projects", tab: 2 },
  { cmd: "pwd", desc: "print current working directory", tab: 5 },
  { cmd: "shortcuts", desc: "show keyboard shortcuts", tab: 2 },
  { cmd: "skills", desc: "show technical skills", tab: 4 },
  { cmd: "socials", desc: "check out social profiles", tab: 3 },
  { cmd: "themes", desc: "check available themes", tab: 4 },
  { cmd: "time", desc: "show current time", tab: 5 },
  { cmd: "welcome", desc: "display hero section", tab: 3 },
  { cmd: "whoami", desc: "about current user", tab: 4 }
];

interface HelpProps {
  onCommandClick?: (cmd: string) => void;
}

const Help: React.FC<HelpProps> = ({ onCommandClick }) => {
  return (
    <Container data-testid="help">
      {commandsList.map(({ cmd, desc, tab }) => (
        <CmdItem key={cmd}>
          <CmdName onClick={() => onCommandClick?.(cmd)}>{cmd}</CmdName>
          {padSpaces(tab)}
          <CmdDesc>- {desc}</CmdDesc>
        </CmdItem>
      ))}
      <KeyboardHelp>
        <div>Tab =&gt; Autocompletes the command</div>
        <div>Up Arrow =&gt; Go back to previous command</div>
        <div>Ctrl + l =&gt; Clear the terminal</div>
      </KeyboardHelp>
    </Container>
  );
};

export default Help;
