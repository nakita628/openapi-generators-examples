import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { accountRouter } from './account'
import { accountsRouter } from './accounts'
import { archivesRouter } from './archives'
import { eventTypesRouter } from './event-types'
import { eventsRouter } from './events'
import { healthRouter } from './health'
import { imagesRouter } from './images'
import { importRouter } from './import'
import { importsRouter } from './imports'
import { oauthRouter } from './oauth'
import { policiesRouter } from './policies'
import { queryRouter } from './query'
import { registriesRouter } from './registries'
import { repositoriesRouter } from './repositories'
import { statusRouter } from './status'
import { subscriptionsRouter } from './subscriptions'
import { summariesRouter } from './summaries'
import { systemRouter } from './system'
import { userRouter } from './user'
import { versionRouter } from './version'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  account: accountRouter,
  accounts: accountsRouter,
  archives: archivesRouter,
  eventTypes: eventTypesRouter,
  events: eventsRouter,
  health: healthRouter,
  images: imagesRouter,
  import: importRouter,
  imports: importsRouter,
  oauth: oauthRouter,
  policies: policiesRouter,
  query: queryRouter,
  registries: registriesRouter,
  repositories: repositoriesRouter,
  status: statusRouter,
  subscriptions: subscriptionsRouter,
  summaries: summariesRouter,
  system: systemRouter,
  user: userRouter,
  version: versionRouter,
})
