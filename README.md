# Memory Game

A responsive visual sequence-memory game where players watch cards appear one at a time, then rebuild the sequence from a shuffled set.

## MVP

- Colours, shapes, and familiar icon categories
- Sequences start at three cards and grow after correct rounds
- One retry per run
- Repeated cards from sequence length six onward
- Position-level feedback and original-sequence reveal
- Local best score, best length, settings, and recall statistics
- Touch, mouse, keyboard, reduced-motion, and accessible card labels
- No account or backend required

## Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Vitest and React Testing Library

## Run locally

```bash
npm ci
npm run dev
```

## Quality checks

```bash
npm run quality
```

Coverage includes all production TypeScript/TSX under src, excluding test files and test setup. The verified initial floors are lines 80.98%, statements 78.60%, functions 81.81%, branches 68.83%. Raise these floors on verified improvements; do not reduce them to pass CI.

## Game rules

1. Choose colours, shapes, or icons.
2. Memorize the cards shown one at a time.
3. Rebuild the order from the shuffled card pool.
4. A correct round adds one card and awards `sequence length² × 10` points.
5. The first mistake uses the retry. The second mistake ends the run.

## Documentation

- [Product Requirements Document](./PRD.md)
- [Technical Specification](./TECHNICAL_SPECIFICATION.md)
