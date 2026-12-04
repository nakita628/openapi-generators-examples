import { initTRPC } from '@trpc/server'
import { reportRouter } from './report'
import { settingsRouter } from './settings'
import { subscriptionsRouter } from './subscriptions'
import { subscriptionsGroupRouter } from './subscriptions-group'

const t = initTRPC.create()

export const appRouter = t.router({
  report: reportRouter,
  settings: settingsRouter,
  subscriptions: subscriptionsRouter,
  subscriptionsGroup: subscriptionsGroupRouter,
})
