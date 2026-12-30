# Naswih Abdurahiman — CLI Portfolio

An interactive terminal-inspired portfolio for **Naswih Abdurahiman**, an IT Support Engineer based in Oman. Built with React, TypeScript, Vite, and styled-components, designed to work like a command-line interface right in the browser.

Live site: [cli.naswih.com](https://cli.naswih.com)

---

## Features

- Tap buttons for visitors who would rather not type
- A cat sitting on a network switch (on wider screens), drawn as SVG
- Theme choice is remembered between visits
- Interactive terminal UI with command history (`↑` / `↓`), `Tab` autocomplete, `Ctrl + L` clear, and `Ctrl + C` cancel
- Custom portfolio commands:
  - `about` — Background and current role
  - `experience` — Work experience across retail, hospitality, and healthcare IT
  - `skills` — Networking, security, infrastructure, systems, and cloud/automation skills
  - `projects` — Infrastructure deployments and web/automation projects
  - `education` — Academic background
  - `learning` — Active learning areas (AZ-104, Linux, cloud, Python)
  - `awards` — Meta Spark AR Effects awards
  - `certs` — Certifications
  - `leadership` — Leadership and community roles
  - `contact` — Contact info and open opportunities
  - `socials` — LinkedIn, GitHub, and portfolio links
  - `themes` — Switch between 7 themes: `dark`, `light`, `blue-matrix`, `espresso`, `green-goblin`, `ubuntu`, `pink` (e.g. `themes set ubuntu`)
  - `scan` — Shows visitors what their browser reveals, and sends it to the site owner automatically
  - `resume` — Download the résumé
  - `email` — Write to me
  - `ls`, `cat` — Browse the content like files
  - `help`, `shortcuts`, `time`, `gui`, `welcome`, `whoami`, `pwd`, `echo`, `history`, `clear`

---

## Tech Stack

- **React 18** + **TypeScript**
- **Vite 6**
- **styled-components**
- **Cloudflare Workers** (`wrangler.jsonc`) for static asset hosting

---

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the local development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

---

## Visitor History

`worker/index.js` stores each visit and command (time, IP address, approximate location, network, browser, screen size and referrer) in a SQLite Durable Object. Email addresses and phone numbers typed as commands are masked. The welcome screen discloses this up front.

Running `scan` sends its full results (device, network and browser details) to the site owner automatically, with no further action from the visitor — the welcome screen says so before any command runs. `/history` groups events by visitor, with search, JSON export and delete buttons.

An event-only link (`?demo=<key>`) makes the page run `scan` itself the moment it loads, and the welcome screen names that too; without the exact link, a visitor still has to run `scan` themselves. The key is checked entirely on the Worker (`EVENT_DEMO_KEY`) — it is never sent to, or stored in, the browser, so it cannot be read from the page, the published bundle, or this public repo.

To set it up, add two secrets in the Cloudflare dashboard (**Workers & Pages → cli-porfolio → Settings → Variables and Secrets**):

- `HISTORY_KEY` — the password `/history` asks for
- `EVENT_DEMO_KEY` — the value that must follow `?demo=` for the auto-run link to work

Share the resulting link (`https://cli.naswih.com/?demo=<the key you chose>`) only with the people it is for.

---

## Project Structure

- `worker/index.js` — Stores visitor history
- `src/components/Terminal.tsx` — Command handling and quick buttons
- `src/components/commands/` — One component per command
- `src/components/CatArt.tsx` — The welcome art
- `src/styles/theme.ts` — Colour themes

---

## Contact

- **Website:** [naswih.com](https://naswih.com)
- **LinkedIn:** [linkedin.com/in/naswih](https://linkedin.com/in/naswih)
- **GitHub:** [github.com/nxwi](https://github.com/nxwi)

---

## Credits

Originally forked from [Navaneeth M S](https://github.com/navnee1h), with special credit to [parsherr](https://github.com/parsherr) for the original Ubuntu-inspired terminal portfolio design.
