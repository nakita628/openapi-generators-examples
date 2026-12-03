import { initTRPC } from '@trpc/server'
import { monitorRouter } from './monitor'
import { scrapeRouter } from './scrape'
import { parseRouter } from './parse'
import { batchRouter } from './batch'
import { crawlRouter } from './crawl'
import { mapRouter } from './map'
import { extractRouter } from './extract'
import { agentRouter } from './agent'
import { teamRouter } from './team'
import { searchRouter } from './search'
import { interactRouter } from './interact'
import { supportRouter } from './support'
import { feedbackRouter } from './feedback'

const t = initTRPC.create()

export const appRouter = t.router({
  monitor: monitorRouter,
  scrape: scrapeRouter,
  parse: parseRouter,
  batch: batchRouter,
  crawl: crawlRouter,
  map: mapRouter,
  extract: extractRouter,
  agent: agentRouter,
  team: teamRouter,
  search: searchRouter,
  interact: interactRouter,
  support: supportRouter,
  feedback: feedbackRouter,
})
