import { initTRPC } from '@trpc/server'
import { accountTypesRouter } from './account-types'
import { adminRouter } from './admin'
import { authRouter } from './auth'
import { banksRouter } from './banks'
import { categoriesRouter } from './categories'
import { categorizeRouter } from './categorize'
import { certificateRouter } from './certificate'
import { clientsRouter } from './clients'
import { configRouter } from './config'
import { connectionsRouter } from './connections'
import { connectorsRouter } from './connectors'
import { incidentsRouter } from './incidents'
import { invoicingRouter } from './invoicing'
import { logsRouter } from './logs'
import { monitoringRouter } from './monitoring'
import { providersRouter } from './providers'
import { psd2RegistrationsRouter } from './psd2-registrations'
import { publickeyRouter } from './publickey'
import { testRouter } from './test'
import { usersRouter } from './users'
import { webauthRouter } from './webauth'
import { webhooksRouter } from './webhooks'

const t = initTRPC.create()

export const appRouter = t.router({
  accountTypes: accountTypesRouter,
  admin: adminRouter,
  auth: authRouter,
  banks: banksRouter,
  categories: categoriesRouter,
  categorize: categorizeRouter,
  certificate: certificateRouter,
  clients: clientsRouter,
  config: configRouter,
  connections: connectionsRouter,
  connectors: connectorsRouter,
  incidents: incidentsRouter,
  invoicing: invoicingRouter,
  logs: logsRouter,
  monitoring: monitoringRouter,
  providers: providersRouter,
  psd2Registrations: psd2RegistrationsRouter,
  publickey: publickeyRouter,
  test: testRouter,
  users: usersRouter,
  webauth: webauthRouter,
  webhooks: webhooksRouter,
})
