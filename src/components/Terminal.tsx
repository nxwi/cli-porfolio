import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import Welcome from './Welcome';
import About from './commands/About';
import Education from './commands/Education';
import Projects from './commands/Projects';
import Skills from './commands/Skills';
import Contact from './commands/Contact';
import Socials from './commands/Socials';
import Themes from './commands/Themes';
import Time from './commands/Time';
import Shortcuts from './commands/Shortcuts';
import Experience from './commands/Experience';
import Learning from './commands/Learning';
import Awards from './commands/Awards';
import Scan from './commands/Scan';
import Certifications from './commands/Certifications';
import Leadership from './commands/Leadership';
import Help, { commandsList } from './commands/Help';
import { themes } from '../styles/theme';
import { log } from '../log';

const TerminalWrapper = styled.div`
  padding: 1.25rem;
  padding-top: max(1rem, env(safe-area-inset-top));
  display: flex;
  flex-direction: column;
  height: 100vh;
  height: 100dvh;
  overflow-y: auto;
`;

const ExecutionsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const PromptLine = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
`;

const PromptPrefix = styled.span`
  margin-right: 0.75rem;
  font-weight: bold;
`;

const VisitorText = styled.span`
  color: ${({ theme }) => theme.colors.secondary};
`;

const HostText = styled.span`
  color: ${({ theme }) => theme.colors.primary};
`;

const InputForm = styled.form`
  display: flex;
  flex-grow: 1;
  align-items: center;
`;

const InputField = styled.input`
  flex-grow: 1;
  background: transparent;
  border: none;
  outline: none;
  color: ${({ theme }) => theme.colors.text[100]};
  font-family: 'IBM Plex Mono', monospace;
  font-size: 1rem;
`;

const EchoOutput = styled.div`
  margin-top: 0.25rem;
  margin-bottom: 0.75rem;
  line-height: 1.5rem;
`;

const ErrorOutput = styled.div`
  margin-top: 0.25rem;
  margin-bottom: 0.75rem;
  color: ${({ theme }) => theme.colors.secondary};
`;

const QuickCommands = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
`;

const QuickButton = styled.button`
  && {
    border: 1px solid ${({ theme }) => theme.colors.primary};
    border-radius: 4px;
    color: ${({ theme }) => theme.colors.primary};
    padding: 0.4rem 0.7rem;
    font-size: 0.85rem;
    cursor: pointer;
  }

  &&:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.secondary};
    outline-offset: 2px;
  }
`;

const quickCommands = ['scan', 'about', 'experience', 'skills', 'projects', 'certs', 'resume', 'contact', 'help'];

const PromptPrefixComponent: React.FC = () => (
  <PromptPrefix>
    <VisitorText>visitor</VisitorText>@<HostText>naswih.com</HostText>:~$
  </PromptPrefix>
);

interface TerminalProps {
  setThemeName: (name: string) => void;
  activeThemeName: string;
}

const Terminal: React.FC<TerminalProps> = ({ setThemeName, activeThemeName: _activeThemeName }) => {
  const [executions, setExecutions] = useState<Array<{ id: string; command: string; output: React.ReactNode }>>([]);
  const [inputVal, setInputVal] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const cmdHistoryRef = useRef<string[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Initialize with welcome screen
  useEffect(() => {
    setExecutions([
      {
        id: 'welcome',
        command: '',
        output: <Welcome onHelpClick={handleHelpClick} />
      }
    ]);
  }, []);

  // Scroll to bottom when commands are executed (keep top visible on initial welcome load)
  useEffect(() => {
    if (executions.length > 1) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [executions]);

  // Keep focus on input without scrolling past the top banner on mobile
  const focusInput = () => {
    inputRef.current?.focus({ preventScroll: true });
  };

  useEffect(() => {
    focusInput();
  }, []);

  useEffect(() => log('visit'), []);

  const handleHelpClick = () => {
    log('tap', 'help');
    handleCommandRun('help');
  };

  const handleCommandRun = (cmdLine: string) => {
    const trimmed = cmdLine.trim();
    if (!trimmed) {
      setExecutions(prev => [
        ...prev,
        {
          id: Math.random().toString(),
          command: '',
          output: null
        }
      ]);
      return;
    }

    // Add to history (keep ref in sync for clickable Help/Welcome closures)
    cmdHistoryRef.current = [trimmed, ...cmdHistoryRef.current];
    setCmdHistory(cmdHistoryRef.current);
    setHistoryIndex(-1);

    const parts = trimmed.split(/\s+/);
    const mainCommand = parts[0].toLowerCase();
    const args = parts.slice(1);

    let outputElement: React.ReactNode = null;

    switch (mainCommand) {
      case 'help':
        outputElement = <Help onCommandClick={handleCommandRun} />;
        break;
      case 'clear':
        setExecutions([]);
        setInputVal('');
        return;
      case 'about':
        outputElement = args.length > 0 ? <ErrorOutput>Usage: about</ErrorOutput> : <About />;
        break;
      case 'experience':
        outputElement = args.length > 0 ? <ErrorOutput>Usage: experience</ErrorOutput> : <Experience />;
        break;
      case 'education':
        outputElement = args.length > 0 ? <ErrorOutput>Usage: education</ErrorOutput> : <Education />;
        break;
      case 'learning':
        outputElement = args.length > 0 ? <ErrorOutput>Usage: learning</ErrorOutput> : <Learning />;
        break;
      case 'certs':
        outputElement = args.length > 0 ? <ErrorOutput>Usage: certs</ErrorOutput> : <Certifications />;
        break;
      case 'leadership':
        outputElement = args.length > 0 ? <ErrorOutput>Usage: leadership</ErrorOutput> : <Leadership />;
        break;
      case 'awards':
        outputElement = args.length > 0 ? <ErrorOutput>Usage: awards</ErrorOutput> : <Awards />;
        break;
      case 'projects':
        outputElement = <Projects args={args} />;
        break;
      case 'skills':
        outputElement = args.length > 0 ? <ErrorOutput>Usage: skills</ErrorOutput> : <Skills />;
        break;
      case 'contact':
        outputElement = args.length > 0 ? <ErrorOutput>Usage: contact</ErrorOutput> : <Contact />;
        break;
      case 'socials':
        outputElement = <Socials args={args} />;
        break;
      case 'themes':
        outputElement = <Themes args={args.map(a => a.toLowerCase())} setThemeName={setThemeName} />;
        break;
      case 'time':
        outputElement = args.length > 0 ? <ErrorOutput>Usage: time</ErrorOutput> : <Time />;
        break;
      case 'shortcuts':
        outputElement = args.length > 0 ? <ErrorOutput>Usage: shortcuts</ErrorOutput> : <Shortcuts />;
        break;
      case 'welcome':
        outputElement = args.length > 0 ? <ErrorOutput>Usage: welcome</ErrorOutput> : <Welcome onHelpClick={handleHelpClick} />;
        break;
      case 'whoami':
        outputElement =
          args.length > 0 ? (
            <ErrorOutput>Usage: whoami</ErrorOutput>
          ) : (
            <EchoOutput>
              visitor — exploring Naswih Abdurahiman (IT Support Engineer, Barka, Oman)
            </EchoOutput>
          );
        break;
      case 'pwd':
        outputElement = args.length > 0 ? <ErrorOutput>Usage: pwd</ErrorOutput> : <EchoOutput>/home/naswih</EchoOutput>;
        break;
      case 'scan':
        outputElement = args.length > 0 ? <ErrorOutput>Usage: scan</ErrorOutput> : <Scan />;
        break;
      case 'privacy':
        outputElement = (
          <EchoOutput>
            This site records visits (IP address, approximate location, browser and screen size) and the
            commands used. To have yours deleted, email hi@naswih.com.
          </EchoOutput>
        );
        break;
      case 'email':
        if (args.length === 0) {
          window.open('mailto:hi@naswih.com', '_self');
          outputElement = (
            <EchoOutput>
              Opening mail client:{' '}
              <a href="mailto:hi@naswih.com" style={{ color: 'inherit', textDecoration: 'underline' }}>
                hi@naswih.com
              </a>
            </EchoOutput>
          );
        } else {
          outputElement = <ErrorOutput>Usage: email</ErrorOutput>;
        }
        break;
      case 'resume':
        if (args.length === 0) {
          window.open('https://naswih.com/Resume%20-%20Naswih%20Abdurahiman.pdf', '_blank', 'noopener,noreferrer');
          outputElement = (
            <EchoOutput>
              Opening resume:{' '}
              <a
                href="https://naswih.com/Resume%20-%20Naswih%20Abdurahiman.pdf"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'inherit', textDecoration: 'underline' }}
              >
                Download PDF
              </a>
            </EchoOutput>
          );
        } else {
          outputElement = <ErrorOutput>Usage: resume</ErrorOutput>;
        }
        break;
      case 'ls': {
        const showAll = args.some(a => a === '-a' || a === '-la' || a === '-al');
        const entries = [
          'about.txt',
          'experience.log',
          'skills.conf',
          'projects/',
          'education.txt',
          'learning.md',
          'awards.txt',
          'certs.txt',
          'leadership.txt',
          'contact.vcf',
          'socials.json'
        ];
        const hidden = ['.bashrc', '.ssh/', '.az-104-notes'];
        const list = showAll ? [...hidden, ...entries] : entries;
        outputElement = (
          <EchoOutput>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem 1.5rem' }}>
              {list.map(item => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </EchoOutput>
        );
        break;
      }
      case 'rm': {
        const lowerArgs = args.map(a => a.toLowerCase());
        const hasRootTarget = lowerArgs.some(a => a === '/' || a === '/*' || a === '~' || a === '~/*');
        if (hasRootTarget) {
          outputElement = (
            <ErrorOutput>
              rm: permission denied (and you don&apos;t even have sudo).
            </ErrorOutput>
          );
        } else {
          outputElement = <ErrorOutput>rm: read-only filesystem</ErrorOutput>;
        }
        break;
      }
      case 'cat': {
        const target = args[0]?.toLowerCase();
        switch (target) {
          case 'about.txt':
            outputElement = <About />;
            break;
          case 'experience.log':
            outputElement = <Experience />;
            break;
          case 'skills.conf':
            outputElement = <Skills />;
            break;
          case 'education.txt':
            outputElement = <Education />;
            break;
          case 'learning.md':
            outputElement = <Learning />;
            break;
          case 'awards.txt':
            outputElement = <Awards />;
            break;
          case 'certs.txt':
            outputElement = <Certifications />;
            break;
          case 'leadership.txt':
            outputElement = <Leadership />;
            break;
          case 'contact.vcf':
            outputElement = <Contact />;
            break;
          case 'socials.json':
            outputElement = <Socials args={[]} />;
            break;
          case '.az-104-notes':
            outputElement = (
              <EchoOutput>
                # AZ-104 Study Notes — Entra ID, RBAC, VNets, Storage, Monitor &amp; Backup (in progress)
              </EchoOutput>
            );
            break;
          case '.bashrc':
            outputElement = (
              <EchoOutput>
                alias ll=&quot;ls -la&quot; | export PS1=&quot;visitor@naswih.com:~$ &quot;
              </EchoOutput>
            );
            break;
          case 'projects':
          case 'projects/':
            outputElement = <ErrorOutput>cat: projects/: Is a directory (try &quot;projects&quot;)</ErrorOutput>;
            break;
          case '.ssh':
          case '.ssh/':
            outputElement = <ErrorOutput>cat: .ssh/: Permission denied</ErrorOutput>;
            break;
          default:
            outputElement = target ? (
              <ErrorOutput>cat: {args[0]}: No such file or directory</ErrorOutput>
            ) : (
              <ErrorOutput>Usage: cat &lt;filename&gt;</ErrorOutput>
            );
            break;
        }
        break;
      }
      case 'sudo': {
        const lowerArgs = args.map(a => a.toLowerCase());
        const isRm = lowerArgs[0] === 'rm';
        const flags = lowerArgs.filter(a => a.startsWith('-'));
        const flagChars = flags
          .filter(f => !f.startsWith('--'))
          .map(f => f.slice(1))
          .join('');
        const hasRecursive = flagChars.includes('r') || flags.includes('--recursive');
        const hasForce = flagChars.includes('f') || flags.includes('--force');
        const hasDangerousTarget = lowerArgs.some(
          a => a === '/' || a === '/*' || a === '~' || a === '~/*'
        );

        if (isRm && hasRecursive && hasForce && hasDangerousTarget) {
          outputElement = (
            <EchoOutput>
              <div>[sudo] password for visitor: ********</div>
              <div style={{ color: '#FF9D00', marginTop: '0.25rem' }}>
                rm: removing &apos;/etc/aruba/wifi.conf&apos;...
              </div>
              <div style={{ color: '#FF9D00' }}>
                rm: removing &apos;/etc/fortinet/firewall.rules&apos;...
              </div>
              <div style={{ color: '#FF9D00' }}>
                rm: removing &apos;/home/naswih/pos-systems&apos;...
              </div>
              <div style={{ color: '#ff5555', fontWeight: 'bold', marginTop: '0.25rem' }}>
                ALERT: Store POS &amp; Wi-Fi offline! Head office is calling!
              </div>
              <div style={{ marginTop: '0.5rem' }}>
                ...just kidding. Nice try! You&apos;re in read-only visitor mode. Nothing was harmed (except maybe my heart rate).
              </div>
            </EchoOutput>
          );
        } else {
          outputElement = (
            <ErrorOutput>
              visitor is not in the sudoers file. This incident will be reported.
            </ErrorOutput>
          );
        }
        break;
      }
      case 'echo':
        outputElement = <EchoOutput>{args.join(' ')}</EchoOutput>;
        break;
      case 'gui':
        if (args.length === 0) {
          window.open('https://naswih.com', '_blank');
          outputElement = null;
        } else {
          outputElement = <ErrorOutput>Usage: gui</ErrorOutput>;
        }
        break;
      case 'history':
        if (args.length === 1 && args[0] === '-c') {
          cmdHistoryRef.current = [];
          setCmdHistory([]);
          setHistoryIndex(-1);
          outputElement = <EchoOutput>History cleared.</EchoOutput>;
        } else if (args.length > 0) {
          outputElement = <ErrorOutput>Usage: history [-c]</ErrorOutput>;
        } else {
          const ordered = cmdHistoryRef.current.slice().reverse();
          outputElement = (
            <EchoOutput>
              {ordered.map((h, i) => (
                <div key={i}>
                  {String(i + 1).padStart(2, '\u00A0')}&nbsp;&nbsp;{h}
                </div>
              ))}
            </EchoOutput>
          );
        }
        break;
      default:
        outputElement = <ErrorOutput>command not found: {mainCommand}</ErrorOutput>;
        break;
    }

    setExecutions(prev => [
      ...prev,
      {
        id: Math.random().toString(),
        command: trimmed,
        output: outputElement
      }
    ]);

    setInputVal('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (inputVal.trim()) log('typed', inputVal.trim());
      handleCommandRun(inputVal);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIndex = historyIndex + 1;
      if (nextIndex < cmdHistory.length) {
        setHistoryIndex(nextIndex);
        setInputVal(cmdHistory[nextIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIndex = historyIndex - 1;
      if (nextIndex >= 0) {
        setHistoryIndex(nextIndex);
        setInputVal(cmdHistory[nextIndex]);
      } else {
        setHistoryIndex(-1);
        setInputVal('');
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const currentInput = inputVal.trim().toLowerCase();
      if (!currentInput) return;

      const availableNames = commandsList.map(c => c.cmd);

      // Autocomplete for themes set
      if (inputVal.toLowerCase().startsWith('themes set ')) {
        const arg = inputVal.substring(11).trim().toLowerCase();
        const matchingThemes = Object.keys(themes).filter(t => t.startsWith(arg));
        if (matchingThemes.length === 1) {
          setInputVal(`themes set ${matchingThemes[0]}`);
        }
        return;
      }

      // Default autocompletion
      const matches = availableNames.filter(c => c.startsWith(currentInput));
      if (matches.length === 1) {
        setInputVal(matches[0]);
      } else if (matches.length > 1) {
        setExecutions(prev => [
          ...prev,
          {
            id: Math.random().toString(),
            command: inputVal,
            output: <EchoOutput>{matches.join('  ')}</EchoOutput>
          }
        ]);
      }
    } else if (e.ctrlKey && e.key === 'l') {
      e.preventDefault();
      setExecutions([]);
      setInputVal('');
    } else if (e.ctrlKey && e.key === 'c') {
      e.preventDefault();
      setExecutions(prev => [
        ...prev,
        {
          id: Math.random().toString(),
          command: inputVal + '^C',
          output: null
        }
      ]);
      setInputVal('');
    }
  };

  return (
    <TerminalWrapper onClick={focusInput}>
      <ExecutionsContainer role="log" aria-live="polite">
        {executions.map(exec => (
          <div key={exec.id}>
            {exec.command !== undefined && exec.id !== 'welcome' && (
              <PromptLine style={{ marginBottom: '0.25rem' }}>
                <PromptPrefixComponent />
                <span>{exec.command}</span>
              </PromptLine>
            )}
            {exec.output}
          </div>
        ))}
      </ExecutionsContainer>
      
      <PromptLine style={{ marginTop: '0.5rem' }}>
        <PromptPrefixComponent />
        <InputForm onSubmit={e => e.preventDefault()}>
          <InputField
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={e => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="Type a command"
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck="false"
          />
        </InputForm>
      </PromptLine>
      {/* stopPropagation keeps a tap from opening the phone keyboard */}
      <QuickCommands aria-label="Quick commands" onClick={e => e.stopPropagation()}>
        {quickCommands.map(cmd => (
          <QuickButton key={cmd} type="button" onClick={() => { log('tap', cmd); handleCommandRun(cmd); }}>
            {cmd}
          </QuickButton>
        ))}
      </QuickCommands>
      <div ref={bottomRef} style={{ height: '1px' }} />
    </TerminalWrapper>
  );
};

export default Terminal;
