// A link the owner hands out in person switches the page into demo mode:
// scan runs itself and says so. The secret it checks lives only on the Worker
// (see worker/index.js and the EVENT_DEMO_KEY note in the README) — nothing
// here, in the repo or in the browser bundle, reveals or can reconstruct it.
export const isEventDemo = (): boolean => (window as any).__EVENT_DEMO__ === true;
