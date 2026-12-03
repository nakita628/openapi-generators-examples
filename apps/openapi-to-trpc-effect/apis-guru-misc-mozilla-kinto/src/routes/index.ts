import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { apiRouter } from './api'
import { heartbeatRouter } from './heartbeat'
import { lbheartbeatRouter } from './lbheartbeat'
import { versionRouter } from './version'
import { batchRouter } from './batch'
import { bucketsRouter } from './buckets'
import { contributeJsonRouter } from './contribute-json'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  api: apiRouter,
  heartbeat: heartbeatRouter,
  lbheartbeat: lbheartbeatRouter,
  version: versionRouter,
  batch: batchRouter,
  buckets: bucketsRouter,
  contributeJson: contributeJsonRouter,
})
