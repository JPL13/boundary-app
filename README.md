# Boundary App

A standalone Next.js prototype based on the boundary calculator files previously added to lunajlee-site-repo. The existing static website is untouched.

## Local development

Next.js requires Node.js 20.9 or newer; Node 24 LTS is recommended.

1. Run npm install.
2. Run npm run dev.
3. Open http://localhost:3000/tools/boundary-calculator.

## Current prototype

- Client-side only. It does not submit or persist the situation text.
- Rule-based keyword matching. The output is a reflection prompt, not an assessment or authoritative recommendation.
- Deploy this folder as its own Vercel project for a free vercel.app address under Vercel Hobby personal, non-commercial use.

## Structure

- app/ — Next.js App Router page and styles
- src/utils/boundaryEngine.ts — heuristic
- src/types/boundary.ts — input and result types
