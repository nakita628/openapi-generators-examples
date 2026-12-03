import { initTRPC } from '@trpc/server'
import { businessUnitsRouter } from './business-units'

const t = initTRPC.create()

export const appRouter = t.router({ businessUnits: businessUnitsRouter })
