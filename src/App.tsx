import React, { useState, useEffect } from 'react';
import styled, { ThemeProvider } from 'styled-components';
import { themes } from './styles/theme';
import { GlobalStyle } from './styles/global';
import Terminal from './components/Terminal';

const AppContainer = styled.div`
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  display: flex;
  flex-direction: column;
`;

// Storage can be unavailable (private mode, blocked cookies), so failures are ignored.
const savedTheme = (): string => {
  try {
    const name = localStorage.getItem('theme');
    return name && Object.prototype.hasOwnProperty.call(themes, name) ? name : 'dark';
  } catch {
    return 'dark';
  }
};

const App: React.FC = () => {
  const [themeName, setThemeName] = useState<string>(savedTheme);

  useEffect(() => {
    try {
      localStorage.setItem('theme', themeName);
    } catch {
      /* not saved */
    }
  }, [themeName]);
  const activeTheme = themes[themeName] || themes.dark;

  return (
    <ThemeProvider theme={activeTheme}>
      <GlobalStyle />
      <AppContainer>
        <Terminal setThemeName={setThemeName} activeThemeName={themeName} />
      </AppContainer>
    </ThemeProvider>
  );
};

export default App;
