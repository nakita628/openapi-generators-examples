import { initTRPC } from '@trpc/server'
import { businessNamesRouter } from './business-names'
import { classificationsRouter } from './classifications'
import { individualsRouter } from './individuals'
import { licensesRouter } from './licenses'
import { organisationsRouter } from './organisations'

const t = initTRPC.create()

export const appRouter = t.router({
  businessNames: businessNamesRouter,
  classifications: classificationsRouter,
  individuals: individualsRouter,
  licenses: licensesRouter,
  organisations: organisationsRouter,
})
