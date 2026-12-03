import { initTRPC } from '@trpc/server'
import { accountRouter } from './account'
import { certificatesRouter } from './certificates'
import { contactsRouter } from './contacts'
import { groupsRouter } from './groups'
import { healthRouter } from './health'
import { mediaRouter } from './media'
import { messagesRouter } from './messages'
import { metricsRouter } from './metrics'
import { settingsRouter } from './settings'
import { statsRouter } from './stats'
import { supportRouter } from './support'
import { usersRouter } from './users'

const t = initTRPC.create()

export const appRouter = t.router({
  account: accountRouter,
  certificates: certificatesRouter,
  contacts: contactsRouter,
  groups: groupsRouter,
  health: healthRouter,
  media: mediaRouter,
  messages: messagesRouter,
  metrics: metricsRouter,
  settings: settingsRouter,
  stats: statsRouter,
  support: supportRouter,
  users: usersRouter,
})
