// Ignition bot: small buys on the first real inflow of a young pump.fun curve,
// adds only deep in profit, wide stop + trailing stop. See strategy.ts.
// The grader runs `node /bot/main.ts` (Node 22 strips the types; no build step).
import { runBot } from './vendor/makefun-bot.ts';
import { createIgnitionBot, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createIgnitionBot(DEFAULT_PARAMS));
