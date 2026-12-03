import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { authorizationsRouter } from './authorizations'
import { bucketsRouter } from './buckets'
import { checksRouter } from './checks'
import { dashboardsRouter } from './dashboards'
import { dbrpsRouter } from './dbrps'
import { deleteRouter } from './delete'
import { documentsRouter } from './documents'
import { flagsRouter } from './flags'
import { healthRouter } from './health'
import { labelsRouter } from './labels'
import { meRouter } from './me'
import { notificationEndpointsRouter } from './notification-endpoints'
import { notificationRulesRouter } from './notification-rules'
import { orgsRouter } from './orgs'
import { queryRouter } from './query'
import { readyRouter } from './ready'
import { scrapersRouter } from './scrapers'
import { setupRouter } from './setup'
import { signinRouter } from './signin'
import { signoutRouter } from './signout'
import { sourcesRouter } from './sources'
import { stacksRouter } from './stacks'
import { tasksRouter } from './tasks'
import { telegrafRouter } from './telegraf'
import { telegrafsRouter } from './telegrafs'
import { templatesRouter } from './templates'
import { usersRouter } from './users'
import { variablesRouter } from './variables'
import { writeRouter } from './write'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  authorizations: authorizationsRouter,
  buckets: bucketsRouter,
  checks: checksRouter,
  dashboards: dashboardsRouter,
  dbrps: dbrpsRouter,
  delete: deleteRouter,
  documents: documentsRouter,
  flags: flagsRouter,
  health: healthRouter,
  labels: labelsRouter,
  me: meRouter,
  notificationEndpoints: notificationEndpointsRouter,
  notificationRules: notificationRulesRouter,
  orgs: orgsRouter,
  query: queryRouter,
  ready: readyRouter,
  scrapers: scrapersRouter,
  setup: setupRouter,
  signin: signinRouter,
  signout: signoutRouter,
  sources: sourcesRouter,
  stacks: stacksRouter,
  tasks: tasksRouter,
  telegraf: telegrafRouter,
  telegrafs: telegrafsRouter,
  templates: templatesRouter,
  users: usersRouter,
  variables: variablesRouter,
  write: writeRouter,
})
