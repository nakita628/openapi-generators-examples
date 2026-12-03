import { initTRPC } from '@trpc/server'
import { collectionsRouter } from './collections'
import { rootRouter } from './root'
import { telemetryRouter } from './telemetry'
import { metricsRouter } from './metrics'
import { healthzRouter } from './healthz'
import { livezRouter } from './livez'
import { readyzRouter } from './readyz'
import { issuesRouter } from './issues'
import { clusterRouter } from './cluster'
import { quotasRouter } from './quotas'
import { aliasesRouter } from './aliases'
import { snapshotsRouter } from './snapshots'

const t = initTRPC.create()

export const appRouter = t.router({
  collections: collectionsRouter,
  root: rootRouter,
  telemetry: telemetryRouter,
  metrics: metricsRouter,
  healthz: healthzRouter,
  livez: livezRouter,
  readyz: readyzRouter,
  issues: issuesRouter,
  cluster: clusterRouter,
  quotas: quotasRouter,
  aliases: aliasesRouter,
  snapshots: snapshotsRouter,
})
