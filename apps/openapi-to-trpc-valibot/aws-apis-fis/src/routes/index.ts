import { initTRPC } from '@trpc/server'
import { experimentTemplatesRouter } from './experiment-templates'
import { actionsRouter } from './actions'
import { experimentsRouter } from './experiments'
import { targetResourceTypesRouter } from './target-resource-types'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  experimentTemplates: experimentTemplatesRouter,
  actions: actionsRouter,
  experiments: experimentsRouter,
  targetResourceTypes: targetResourceTypesRouter,
  tags: tagsRouter,
})
