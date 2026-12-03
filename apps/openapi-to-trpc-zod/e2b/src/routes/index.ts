import { initTRPC } from '@trpc/server'
import { healthRouter } from './health'
import { teamsRouter } from './teams'
import { unstableRouter } from './unstable'
import { sandboxesRouter } from './sandboxes'
import { v2Router } from './v2'
import { snapshotsRouter } from './snapshots'
import { v3Router } from './v3'
import { templatesRouter } from './templates'
import { defaultTemplatesRouter } from './default-templates'
import { nodesRouter } from './nodes'
import { adminRouter } from './admin'
import { apiKeysRouter } from './api-keys'
import { volumesRouter } from './volumes'
import { secretsRouter } from './secrets'
import { clustersRouter } from './clusters'
import { eventsRouter } from './events'

const t = initTRPC.create()

export const appRouter = t.router({
  health: healthRouter,
  teams: teamsRouter,
  unstable: unstableRouter,
  sandboxes: sandboxesRouter,
  v2: v2Router,
  snapshots: snapshotsRouter,
  v3: v3Router,
  templates: templatesRouter,
  defaultTemplates: defaultTemplatesRouter,
  nodes: nodesRouter,
  admin: adminRouter,
  apiKeys: apiKeysRouter,
  volumes: volumesRouter,
  secrets: secretsRouter,
  clusters: clustersRouter,
  events: eventsRouter,
})
