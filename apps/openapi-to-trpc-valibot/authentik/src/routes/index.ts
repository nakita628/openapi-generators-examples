import { initTRPC } from '@trpc/server'
import { adminRouter } from './admin'
import { agentsRouter } from './agents'
import { authenticatorsRouter } from './authenticators'
import { coreRouter } from './core'
import { cryptoRouter } from './crypto'
import { debugRouter } from './debug'
import { endpointsRouter } from './endpoints'
import { enterpriseRouter } from './enterprise'
import { eventsRouter } from './events'
import { flowsRouter } from './flows'
import { lifecycleRouter } from './lifecycle'
import { managedRouter } from './managed'
import { oauth2Router } from './oauth2'
import { outpostsRouter } from './outposts'
import { policiesRouter } from './policies'
import { propertymappingsRouter } from './propertymappings'
import { providersRouter } from './providers'
import { racRouter } from './rac'
import { rbacRouter } from './rbac'
import { reportsRouter } from './reports'
import { requestsRouter } from './requests'
import { rootRouter } from './root'
import { schemaRouter } from './schema'
import { sourcesRouter } from './sources'
import { ssfRouter } from './ssf'
import { stagesRouter } from './stages'
import { tasksRouter } from './tasks'

const t = initTRPC.create()

export const appRouter = t.router({
  admin: adminRouter,
  agents: agentsRouter,
  authenticators: authenticatorsRouter,
  core: coreRouter,
  crypto: cryptoRouter,
  debug: debugRouter,
  endpoints: endpointsRouter,
  enterprise: enterpriseRouter,
  events: eventsRouter,
  flows: flowsRouter,
  lifecycle: lifecycleRouter,
  managed: managedRouter,
  oauth2: oauth2Router,
  outposts: outpostsRouter,
  policies: policiesRouter,
  propertymappings: propertymappingsRouter,
  providers: providersRouter,
  rac: racRouter,
  rbac: rbacRouter,
  reports: reportsRouter,
  requests: requestsRouter,
  root: rootRouter,
  schema: schemaRouter,
  sources: sourcesRouter,
  ssf: ssfRouter,
  stages: stagesRouter,
  tasks: tasksRouter,
})
