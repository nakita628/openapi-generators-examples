import { initTRPC } from '@trpc/server'
import { catalogRouter } from './catalog'
import { providersRouter } from './providers'
import { integrationsRouter } from './integrations'
import { connectionRouter } from './connection'
import { connectionsRouter } from './connections'
import { scriptsRouter } from './scripts'
import { functionsRouter } from './functions'
import { recordsRouter } from './records'
import { syncRouter } from './sync'
import { actionRouter } from './action'
import { environmentsRouter } from './environments'
import { environmentVariablesRouter } from './environment-variables'
import { environmentRouter } from './environment'
import { proxyRouter } from './proxy'
import { connectRouter } from './connect'

const t = initTRPC.create()

export const appRouter = t.router({
  catalog: catalogRouter,
  providers: providersRouter,
  integrations: integrationsRouter,
  connection: connectionRouter,
  connections: connectionsRouter,
  scripts: scriptsRouter,
  functions: functionsRouter,
  records: recordsRouter,
  sync: syncRouter,
  action: actionRouter,
  environments: environmentsRouter,
  environmentVariables: environmentVariablesRouter,
  environment: environmentRouter,
  proxy: proxyRouter,
  connect: connectRouter,
})
