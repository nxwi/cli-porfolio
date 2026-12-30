import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { shareScan } from '../../log';

// Everything here is readable without a permission prompt. It is shown to the
// visitor, and saved only if they tap the share button.

const Container = styled.div`
  margin-top: 0.25rem;
  margin-bottom: 0.75rem;
  max-width: 760px;
`;

const Title = styled.div`
  color: ${({ theme }) => theme.colors.secondary};
  font-weight: 700;
  margin: 0.6rem 0 0.2rem;
`;

const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0 0.75rem;

  span:first-child {
    color: ${({ theme }) => theme.colors.primary};
    min-width: 11rem;
  }

  span:last-child {
    color: ${({ theme }) => theme.colors.text[200]};
    overflow-wrap: anywhere;
    min-width: 0;
  }
`;

const ShareButton = styled.button`
  && {
    margin-top: 0.75rem;
    border: 1px solid ${({ theme }) => theme.colors.secondary};
    border-radius: 4px;
    color: ${({ theme }) => theme.colors.secondary};
    padding: 0.4rem 0.7rem;
    cursor: pointer;
  }
`;

type Group = [string, [string, string][]];

const yesNo = (value: boolean) => (value ? 'yes' : 'no');
const media = (query: string) => window.matchMedia(query).matches;

const graphicsCard = () => {
  const gl = document.createElement('canvas').getContext('webgl');
  if (!gl) return 'hidden';
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  return String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
};

// Small differences in how a device draws text make this value fairly distinctive
const canvasPrint = () => {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return 'blocked';
  ctx.font = '16px serif';
  ctx.fillText('naswih.com 🐱 fingerprint', 2, 20);
  let hash = 0;
  for (const char of canvas.toDataURL()) hash = (hash * 31 + char.charCodeAt(0)) | 0;
  return (hash >>> 0).toString(16);
};

const collect = async (): Promise<Group[]> => {
  // These APIs are not available in every browser
  const nav = navigator as any;
  const attempt = async <T,>(task: () => Promise<T>): Promise<T | undefined> => {
    try {
      return await task();
    } catch {
      return undefined;
    }
  };
  const [me, battery, storage, devices] = await Promise.all([
    attempt(async () => (await fetch('/me')).json()),
    attempt<any>(async () => nav.getBattery?.()),
    attempt(async () => navigator.storage?.estimate()),
    attempt(async () => navigator.mediaDevices?.enumerateDevices()),
  ]);
  const count = (kind: string) => String(devices?.filter(d => d.kind === kind).length ?? 'hidden');

  return [
    ['Where you are', [
      ['IP address', me?.ip || 'unknown'],
      ['Location (approx.)', [me?.city, me?.region, me?.country].filter(Boolean).join(', ') || 'unknown'],
      ['Internet provider', me?.network || 'unknown'],
      ['Time zone', Intl.DateTimeFormat().resolvedOptions().timeZone],
      ['Local time', new Date().toLocaleString()],
    ]],
    ['Your device', [
      ['Platform', nav.userAgentData?.platform || navigator.platform],
      ['Screen', `${screen.width} x ${screen.height} at ${window.devicePixelRatio}x`],
      ['Window', `${window.innerWidth} x ${window.innerHeight}`],
      ['Processor cores', String(navigator.hardwareConcurrency ?? 'hidden')],
      ['Memory', nav.deviceMemory ? `about ${nav.deviceMemory} GB or more` : 'hidden'],
      ['Graphics card', graphicsCard()],
      ['Touch points', String(navigator.maxTouchPoints)],
      ['Battery', battery ? `${Math.round(battery.level * 100)}%${battery.charging ? ', charging' : ''}` : 'hidden'],
      ['Cameras', count('videoinput')],
      ['Microphones', count('audioinput')],
      ['Storage quota', storage?.quota ? `${(storage.quota / 1e9).toFixed(0)} GB` : 'hidden'],
    ]],
    ['Your browser', [
      ['User agent', navigator.userAgent],
      ['Languages', navigator.languages.join(', ')],
      ['Connection', nav.connection ? `${nav.connection.effectiveType}, ${nav.connection.downlink} Mbps` : 'hidden'],
      ['Came from', document.referrer || 'typed the address or hidden'],
      ['Dark mode', yesNo(media('(prefers-color-scheme: dark)'))],
      ['Reduced motion', yesNo(media('(prefers-reduced-motion: reduce)'))],
      ['Cookies allowed', yesNo(navigator.cookieEnabled)],
      ['Do Not Track', navigator.doNotTrack === '1' ? 'on' : 'off'],
      ['Canvas fingerprint', canvasPrint()],
    ]],
  ];
};

const Scan: React.FC = () => {
  const [groups, setGroups] = useState<Group[]>();
  const [status, setStatus] = useState('Share my scan with the site owner');

  useEffect(() => {
    collect().then(setGroups);
  }, []);

  if (!groups) return <Container>Scanning...</Container>;

  return (
    <Container data-testid="scan">
      <div>No pop-up asked you for any of this.</div>
      {groups.map(([title, rows]) => (
        <div key={title}>
          <Title>{title}</Title>
          {rows.map(([label, value]) => (
            <Row key={label}>
              <span>{label}</span>
              <span>{value}</span>
            </Row>
          ))}
        </div>
      ))}
      <ShareButton
        type="button"
        onClick={e => {
          e.stopPropagation();
          setStatus('Sharing...');
          shareScan(Object.fromEntries(groups.flatMap(([, rows]) => rows))).then(
            () => setStatus('Shared with the site owner'),
            () => setStatus('Could not share. Tap to retry')
          );
        }}
      >
        {status}
      </ShareButton>
      <Title>What this site keeps</Title>
      <div>
        Your IP address, approximate location, browser, screen size and the commands you use. Run
        &quot;privacy&quot; to ask for deletion.
      </div>
    </Container>
  );
};

export default Scan;
