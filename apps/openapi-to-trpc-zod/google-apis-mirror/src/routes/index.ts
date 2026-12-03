import { initTRPC } from '@trpc/server'
import { accountsRouter } from './accounts'
import { contactsRouter } from './contacts'
import { locationsRouter } from './locations'
import { settingsRouter } from './settings'
import { subscriptionsRouter } from './subscriptions'
import { timelineRouter } from './timeline'

const t = initTRPC.create()

export const appRouter = t.router({
  accounts: accountsRouter,
  contacts: contactsRouter,
  locations: locationsRouter,
  settings: settingsRouter,
  subscriptions: subscriptionsRouter,
  timeline: timelineRouter,
})
