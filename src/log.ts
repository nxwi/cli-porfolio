// Random id, held only in memory, so one visit's commands can be grouped
const session = Math.random().toString(36).slice(2, 10);

export const log = (kind: 'visit' | 'typed' | 'tap', command = '') => {
  navigator.sendBeacon?.(
    '/log',
    JSON.stringify({
      kind,
      command: command.slice(0, 200),
      session,
      screen: `${window.screen.width}x${window.screen.height}`,
      referrer: document.referrer,
    })
  );
};
