import { initTRPC } from '@trpc/server'
import { configRouter } from './config'
import { apiKeysRouter } from './api-keys'
import { organizationsRouter } from './organizations'
import { regionsRouter } from './regions'
import { usersRouter } from './users'
import { sharedRegionsRouter } from './shared-regions'
import { sandboxRouter } from './sandbox'
import { runnersRouter } from './runners'
import { toolboxRouter } from './toolbox'
import { snapshotsRouter } from './snapshots'
import { previewRouter } from './preview'
import { volumesRouter } from './volumes'
import { jobsRouter } from './jobs'
import { dockerRegistryRouter } from './docker-registry'
import { adminRouter } from './admin'
import { webhooksRouter } from './webhooks'
import { auditRouter } from './audit'
import { objectStorageRouter } from './object-storage'
import { healthRouter } from './health'

const t = initTRPC.create()

export const appRouter = t.router({
  config: configRouter,
  apiKeys: apiKeysRouter,
  organizations: organizationsRouter,
  regions: regionsRouter,
  users: usersRouter,
  sharedRegions: sharedRegionsRouter,
  sandbox: sandboxRouter,
  runners: runnersRouter,
  toolbox: toolboxRouter,
  snapshots: snapshotsRouter,
  preview: previewRouter,
  volumes: volumesRouter,
  jobs: jobsRouter,
  dockerRegistry: dockerRegistryRouter,
  admin: adminRouter,
  webhooks: webhooksRouter,
  audit: auditRouter,
  objectStorage: objectStorageRouter,
  health: healthRouter,
})
