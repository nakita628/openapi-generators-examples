import { initTRPC } from '@trpc/server'
import { suiteDefinitionsRouter } from './suite-definitions'
import { endpointRouter } from './endpoint'
import { suiteRunsRouter } from './suite-runs'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  suiteDefinitions: suiteDefinitionsRouter,
  endpoint: endpointRouter,
  suiteRuns: suiteRunsRouter,
  tags: tagsRouter,
})
