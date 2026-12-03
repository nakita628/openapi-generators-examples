import { initTRPC } from '@trpc/server'
import { accountsRouter } from './accounts'
import { adclientsRouter } from './adclients'
import { associationsessionsRouter } from './associationsessions'
import { reportsRouter } from './reports'

const t = initTRPC.create()

export const appRouter = t.router({
  accounts: accountsRouter,
  adclients: adclientsRouter,
  associationsessions: associationsessionsRouter,
  reports: reportsRouter,
})
