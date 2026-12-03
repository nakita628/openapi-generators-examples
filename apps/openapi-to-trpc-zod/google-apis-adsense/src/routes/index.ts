import { initTRPC } from '@trpc/server'
import { accountsRouter } from './accounts'
import { adclientsRouter } from './adclients'
import { alertsRouter } from './alerts'
import { metadataRouter } from './metadata'
import { paymentsRouter } from './payments'
import { reportsRouter } from './reports'
import { savedadstylesRouter } from './savedadstyles'

const t = initTRPC.create()

export const appRouter = t.router({
  accounts: accountsRouter,
  adclients: adclientsRouter,
  alerts: alertsRouter,
  metadata: metadataRouter,
  payments: paymentsRouter,
  reports: reportsRouter,
  savedadstyles: savedadstylesRouter,
})
