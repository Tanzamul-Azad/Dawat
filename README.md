<p align="center">
  <a href="https://dawatcard.netlify.app/"><img src="output/portfolio/dawat-portfolio-cover-v1.png" width="720" alt="Dawat: a Bengali wedding invitation on a phone, next to the couple's dashboard"></a>
</p>

<h1 align="center">Dawat</h1>

<p align="center">
  Digital wedding invitations for Bangladesh, in Bangla first.<br>
  <a href="https://dawatcard.netlify.app/"><b>Open Dawat</b></a> &nbsp;·&nbsp;
  <a href="web/README.md">Developer guide</a> &nbsp;·&nbsp;
  <a href="docs/README.md">Planning docs</a>
</p>

A couple picks a card, writes their details and publishes it. Every household then gets its own link that shows only the events it is invited to. Guests reply from their phone, and the couple sees who is coming to what.

**Status:** in active development. The app is live, and the remaining launch work is tracked in [task.md](task.md).

## What it does

**For couples**

- Edit the card in Bangla or English, with autosave and a preview that matches what guests see
- Add up to five photos, cropped and stripped of location data on the server
- Invite households by name, choose their events and set how many people each can bring
- See replies per event, read private wishes and export the guest list
- Replace or revoke a link without losing the replies already sent

**For guests**

- Open a personal link with no account and no name to type
- Accept or decline each event, and change the answer until the deadline
- Leave a wish that only the couple can read

**For the seller**

- Record an order, confirm its payment and activate the customer's workspace, behind two-factor sign-in

## How it works

```mermaid
flowchart LR
    S[Seller confirms order] --> W[Couple's workspace]
    W --> P[Published card]
    P --> L[Personal household links]
    L --> G[Guest replies on a phone]
    G --> W
```

Each wedding is isolated in the database with PostgreSQL row-level security, so one couple can't read or change another's data, even by editing IDs in a request. Personal links are exchanged for a short-lived cookie limited to that household.

## Built with

| Area | Tools |
| --- | --- |
| App | Next.js 16, React 19, TypeScript, Motion |
| Backend | Supabase: Auth, PostgreSQL, private Storage |
| Validation and forms | Zod, React Hook Form |
| Photos | sharp |
| Tests | Vitest, Testing Library, PGlite |
| Hosting | Netlify |

## Run it locally

You need Node.js 22 and Docker Desktop.

```sh
git clone https://github.com/Tanzamul-Azad/Dawat.git
cd Dawat/web
npm ci
npm run backend:start
npm run backend:env
npm run dev
```

Open http://127.0.0.1:3000. Sign-in codes arrive in the local inbox at http://127.0.0.1:54324, so no real email is sent. The [developer guide](web/README.md) covers the seller account and hosted setup.

## Checks

```sh
npm run typecheck
npm test
npm run build
```

GitHub Actions runs all three on every push and pull request.

## Find your way around

| Path | What is there |
| --- | --- |
| [`web/`](web) | The Next.js app |
| [`web/supabase/`](web/supabase) | Database migrations, policies and email templates |
| [`architecture.md`](architecture.md) | Identity, isolation, transactions and recovery |
| [`website-design.md`](website-design.md) | Screens, type, layout and motion |
| [`docs/`](docs/README.md) | Plans, specs, decisions and test evidence |

Built by [Tanzamul Azad](https://tanzamul.dev).
