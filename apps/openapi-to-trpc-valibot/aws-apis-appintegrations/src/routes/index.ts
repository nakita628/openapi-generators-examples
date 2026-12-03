import { initTRPC } from '@trpc/server'
import { dataIntegrationsRouter } from './data-integrations'
import { eventIntegrationsRouter } from './event-integrations'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  dataIntegrations: dataIntegrationsRouter,
  eventIntegrations: eventIntegrationsRouter,
  tags: tagsRouter,
})
