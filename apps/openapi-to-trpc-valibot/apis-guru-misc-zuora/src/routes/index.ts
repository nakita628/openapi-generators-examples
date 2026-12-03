import { initTRPC } from '@trpc/server'
import { chargeMetricsRouter } from './charge-metrics'
import { eventsRouter } from './events'
import { notificationsRouter } from './notifications'
import { oauthRouter } from './oauth'
import { objectsRouter } from './objects'
import { queryRouter } from './query'
import { settingsRouter } from './settings'
import { v1Router } from './v1'
import { workflowsRouter } from './workflows'

const t = initTRPC.create()

export const appRouter = t.router({
  chargeMetrics: chargeMetricsRouter,
  events: eventsRouter,
  notifications: notificationsRouter,
  oauth: oauthRouter,
  objects: objectsRouter,
  query: queryRouter,
  settings: settingsRouter,
  v1: v1Router,
  workflows: workflowsRouter,
})
