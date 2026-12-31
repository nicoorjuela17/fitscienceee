# FITSCIENCE website

A bilingual (Spanish/English) website for FITSCIENCE, a science-based training and nutrition business in Bogotá.

Live site: https://fitscienceee.vercel.app

## What it does

- Presents the training and nutrition plans, the team and the FAQ
- Links visitors to WhatsApp to book an appointment
- Keeps the business details, plans and prices in one file, `src/config/siteConfig.ts`, so they can change without touching the design

## How it was built

**AI wrote all of the code. I directed it.**

I used Lovable to generate the site. My part was the design decisions, the content, and telling the AI what to build and what to change. I did not write the code by hand.

I believe this is what AI is for: taking over repetitive, manual work. The human's job becomes setting the direction, using the concepts they know to lead and to decide.

## Built with

React, TypeScript, Vite, Tailwind CSS, shadcn/ui, Vercel (hosting)

## Run it locally

1. Run `npm install`
2. Run `npm run dev`

## Known limits

- The contact form is a prototype: it shows a confirmation but does not send the message yet
