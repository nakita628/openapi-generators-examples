import { initTRPC } from '@trpc/server'
import { aquiferCodesRouter } from './aquifer-codes'
import { aquifersRouter } from './aquifers'
import { citiesRouter } from './cities'
import { configRouter } from './config'
import { drillersRouter } from './drillers'
import { keycloakRouter } from './keycloak'
import { submissionsRouter } from './submissions'
import { surveysRouter } from './surveys'
import { wellsRouter } from './wells'

const t = initTRPC.create()

export const appRouter = t.router({
  aquiferCodes: aquiferCodesRouter,
  aquifers: aquifersRouter,
  cities: citiesRouter,
  config: configRouter,
  drillers: drillersRouter,
  keycloak: keycloakRouter,
  submissions: submissionsRouter,
  surveys: surveysRouter,
  wells: wellsRouter,
})
