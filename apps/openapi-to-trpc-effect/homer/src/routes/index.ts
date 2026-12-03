import { initTRPC } from '@trpc/server'
import { authRouter } from './auth'
import { usersRouter } from './users'
import { meRouter } from './me'
import { transactionsRouter } from './transactions'
import { messagesRouter } from './messages'
import { exportsRouter } from './exports'
import { importsRouter } from './imports'
import { dashboardsRouter } from './dashboards'
import { mappingsRouter } from './mappings'
import { hepsubsRouter } from './hepsubs'
import { aliasesRouter } from './aliases'
import { ipaliasesRouter } from './ipaliases'
import { advancedRouter } from './advanced'
import { scriptsRouter } from './scripts'
import { openapiJsonRouter } from './openapi-json'
import { authTokensRouter } from './auth-tokens'
import { agentsRouter } from './agents'
import { dbRouter } from './db'
import { modulesRouter } from './modules'
import { statisticsRouter } from './statistics'
import { logsRouter } from './logs'
import { integrationsRouter } from './integrations'
import { streamRouter } from './stream'

const t = initTRPC.create()

export const appRouter = t.router({
  auth: authRouter,
  users: usersRouter,
  me: meRouter,
  transactions: transactionsRouter,
  messages: messagesRouter,
  exports: exportsRouter,
  imports: importsRouter,
  dashboards: dashboardsRouter,
  mappings: mappingsRouter,
  hepsubs: hepsubsRouter,
  aliases: aliasesRouter,
  ipaliases: ipaliasesRouter,
  advanced: advancedRouter,
  scripts: scriptsRouter,
  openapiJson: openapiJsonRouter,
  authTokens: authTokensRouter,
  agents: agentsRouter,
  db: dbRouter,
  modules: modulesRouter,
  statistics: statisticsRouter,
  logs: logsRouter,
  integrations: integrationsRouter,
  stream: streamRouter,
})
