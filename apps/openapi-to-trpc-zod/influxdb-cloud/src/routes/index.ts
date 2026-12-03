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
import { setupRouter } from './setup'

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
  setup: setupRouter,
})
