import { initTRPC } from '@trpc/server'
import { clitokenRouter } from './clitoken'
import { environmentsRouter } from './environments'
import { webtokenRouter } from './webtoken'
import { tagsRouter } from './tags'
import { metricsRouter } from './metrics'

const t = initTRPC.create()

export const appRouter = t.router({
  clitoken: clitokenRouter,
  environments: environmentsRouter,
  webtoken: webtokenRouter,
  tags: tagsRouter,
  metrics: metricsRouter,
})
