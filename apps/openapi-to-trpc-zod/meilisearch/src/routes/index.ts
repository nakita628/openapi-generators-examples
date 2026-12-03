import { initTRPC } from '@trpc/server'
import { batchesRouter } from './batches'
import { dumpsRouter } from './dumps'
import { experimentalFeaturesRouter } from './experimental-features'
import { healthRouter } from './health'
import { indexesRouter } from './indexes'
import { keysRouter } from './keys'
import { logsRouter } from './logs'
import { metricsRouter } from './metrics'
import { multiSearchRouter } from './multi-search'
import { networkRouter } from './network'
import { snapshotsRouter } from './snapshots'
import { statsRouter } from './stats'
import { swapIndexesRouter } from './swap-indexes'
import { tasksRouter } from './tasks'
import { versionRouter } from './version'

const t = initTRPC.create()

export const appRouter = t.router({
  batches: batchesRouter,
  dumps: dumpsRouter,
  experimentalFeatures: experimentalFeaturesRouter,
  health: healthRouter,
  indexes: indexesRouter,
  keys: keysRouter,
  logs: logsRouter,
  metrics: metricsRouter,
  multiSearch: multiSearchRouter,
  network: networkRouter,
  snapshots: snapshotsRouter,
  stats: statsRouter,
  swapIndexes: swapIndexesRouter,
  tasks: tasksRouter,
  version: versionRouter,
})
