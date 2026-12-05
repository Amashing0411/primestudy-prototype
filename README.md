# PrimeStudy

A Next.js study app prototype with a quiz and a hearts-based progress mechanic.

## What it does

- **Quiz:** Answer questions and see feedback, completion, or an out-of-hearts state.
- **Study flow:** Dashboard, quiz, profile and settings screens.
- **State:** Quiz hearts are managed with Zustand.

## Run locally

Install Node.js and npm, then run:

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). For a production build, run npm run build.

## Project structure

app/quiz contains the quiz; store holds the hearts store, and components contains shared UI.

## Status

Prototype only. Use dummy inputs if previewing sign-in; it is not a production account system.
