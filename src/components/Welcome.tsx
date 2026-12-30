import React from 'react';
import styled from 'styled-components';
import CatArt from './CatArt';
import { isEventDemo } from '../event';

const Container = styled.div`
  margin-top: 0.25rem;
  margin-bottom: 0.75rem;
`;

const FlexContainer = styled.div`
  display: flex;
  flex-direction: row;
  gap: 2rem;
  align-items: flex-start;
  
  @media (max-width: 968px) {
    flex-direction: column;
  }
`;

const LeftSide = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1.2;
`;

const RightSide = styled.div`
  display: none;
  
  @media (min-width: 968px) {
    display: block;
    flex: 1;
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const PreText = styled.pre`
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.9rem;
  margin: 0;
  white-space: pre;
  color: ${({ theme }) => theme.colors.primary};
  
  @media (max-width: 768px) {
    font-size: 0.65rem;
    white-space: pre-wrap;
  }
`;

const Separator = styled.div`
  color: ${({ theme }) => theme.colors.text[300]};
  margin: 0.5rem 0;
`;

const GUILink = styled.a`
  color: ${({ theme }) => theme.colors.primary};
  text-decoration: none;
  font-weight: bold;
  
  &:hover {
    text-decoration: underline;
  }
`;

const Disclaimer = styled.div`
  color: ${({ theme }) => theme.colors.text[300]};
  font-size: 0.8rem;
  line-height: 1.4;
`;

const InteractiveHelp = styled.span`
  color: ${({ theme }) => theme.colors.primary};
  text-decoration: none;
  cursor: pointer;
  font-weight: bold;
  
  &:hover {
    text-decoration: underline;
  }
`;

interface WelcomeProps {
  onHelpClick: () => void;
}

const Welcome: React.FC<WelcomeProps> = ({ onHelpClick }) => {
  return (
    <Container data-testid="welcome">
      <FlexContainer>
        <LeftSide>
          <PreText>
{["",
  "   _   _                    _ _     ",
  "  | \\ | | __ _ _____      _(_) |__  ",
  "  |  \\| |/ _` / __\\ \\ /\\ / / | '_ \\ ",
  "  | |\\  | (_| \\__ \\\\ V  V /| | | | |",
  "  |_| \\_|\\__,_|___/ \\_/\\_/ |_|_| |_|"
].join("\n")}
          </PreText>
          <div>
            Hey, I&apos;m Naswih. I build networks, troubleshoot problems, and occasionally break things just to understand how they work.
          </div>
          <div>Welcome to my interactive portfolio.</div>
          <Disclaimer>
            Note: this site records your visit (IP address, approximate location, browser, screen size)
            and the commands you use. Running <b>scan</b> also sends everything it shows you — including
            device, network and browser details — straight to the site owner.
          </Disclaimer>
          {isEventDemo() && (
            <Disclaimer>
              You opened this page&apos;s event demo link. On this link only, it automatically runs{' '}
              <b>scan</b> and sends the full result below to the site owner, with no further action from
              you.
            </Disclaimer>
          )}
          <Separator>----</Separator>
          <div>
            This is my main portfolio site:{" "}
            <GUILink href="https://naswih.com" target="_blank" rel="noopener noreferrer">
              naswih.com
            </GUILink>
          </div>

          <div>
            For a list of available commands, type{" "}
            <InteractiveHelp onClick={onHelpClick}>help</InteractiveHelp>
          </div>
        </LeftSide>
        <RightSide>
          <CatArt />
        </RightSide>
      </FlexContainer>
    </Container>
  );
};

export default Welcome;
