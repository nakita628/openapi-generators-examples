import { initTRPC } from '@trpc/server'
import { apiRouter } from './api'
import { clusterRouter } from './cluster'
import { namespacesRouter } from './namespaces'
import { systemInfoRouter } from './system-info'

const t = initTRPC.create()

export const appRouter = t.router({
  api: apiRouter,
  cluster: clusterRouter,
  namespaces: namespacesRouter,
  systemInfo: systemInfoRouter,
})
