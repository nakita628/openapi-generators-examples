import { initTRPC } from '@trpc/server'
import { accountRouter } from './account'
import { avatarsRouter } from './avatars'
import { databasesRouter } from './databases'
import { functionsRouter } from './functions'
import { graphqlRouter } from './graphql'
import { healthRouter } from './health'
import { localeRouter } from './locale'
import { messagingRouter } from './messaging'
import { sitesRouter } from './sites'
import { storageRouter } from './storage'
import { teamsRouter } from './teams'
import { tokensRouter } from './tokens'
import { usersRouter } from './users'

const t = initTRPC.create()

export const appRouter = t.router({
  account: accountRouter,
  avatars: avatarsRouter,
  databases: databasesRouter,
  functions: functionsRouter,
  graphql: graphqlRouter,
  health: healthRouter,
  locale: localeRouter,
  messaging: messagingRouter,
  sites: sitesRouter,
  storage: storageRouter,
  teams: teamsRouter,
  tokens: tokensRouter,
  users: usersRouter,
})
