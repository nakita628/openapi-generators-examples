import { initTRPC } from '@trpc/server'
import { signinRouter } from './signin'
import { signoutRouter } from './signout'
import { pingRouter } from './ping'
import { rootRouter } from './root'
import { dbrpsRouter } from './dbrps'
import { telegrafRouter } from './telegraf'
import { telegrafsRouter } from './telegrafs'
import { variablesRouter } from './variables'
import { writeRouter } from './write'
import { deleteRouter } from './delete'
import { labelsRouter } from './labels'
import { dashboardsRouter } from './dashboards'
import { queryRouter } from './query'
import { bucketsRouter } from './buckets'
import { orgsRouter } from './orgs'
import { resourcesRouter } from './resources'
import { stacksRouter } from './stacks'
import { templatesRouter } from './templates'
import { tasksRouter } from './tasks'
import { flagsRouter } from './flags'
import { meRouter } from './me'
import { usersRouter } from './users'
import { checksRouter } from './checks'
import { notificationRulesRouter } from './notification-rules'
import { notificationEndpointsRouter } from './notification-endpoints'
import { authorizationsRouter } from './authorizations'
import { debugRouter } from './debug'
import { healthRouter } from './health'
import { metricsRouter } from './metrics'
import { readyRouter } from './ready'
import { setupRouter } from './setup'
import { sourcesRouter } from './sources'
import { scrapersRouter } from './scrapers'
import { backupRouter } from './backup'
import { restoreRouter } from './restore'
import { configRouter } from './config'
import { remotesRouter } from './remotes'
import { replicationsRouter } from './replications'

const t = initTRPC.create()

export const appRouter = t.router({
  signin: signinRouter,
  signout: signoutRouter,
  ping: pingRouter,
  root: rootRouter,
  dbrps: dbrpsRouter,
  telegraf: telegrafRouter,
  telegrafs: telegrafsRouter,
  variables: variablesRouter,
  write: writeRouter,
  delete: deleteRouter,
  labels: labelsRouter,
  dashboards: dashboardsRouter,
  query: queryRouter,
  buckets: bucketsRouter,
  orgs: orgsRouter,
  resources: resourcesRouter,
  stacks: stacksRouter,
  templates: templatesRouter,
  tasks: tasksRouter,
  flags: flagsRouter,
  me: meRouter,
  users: usersRouter,
  checks: checksRouter,
  notificationRules: notificationRulesRouter,
  notificationEndpoints: notificationEndpointsRouter,
  authorizations: authorizationsRouter,
  debug: debugRouter,
  health: healthRouter,
  metrics: metricsRouter,
  ready: readyRouter,
  setup: setupRouter,
  sources: sourcesRouter,
  scrapers: scrapersRouter,
  backup: backupRouter,
  restore: restoreRouter,
  config: configRouter,
  remotes: remotesRouter,
  replications: replicationsRouter,
})
