import { initTRPC } from '@trpc/server'
import { referenceDataRouter } from './reference-data'

const t = initTRPC.create()

export const appRouter = t.router({ referenceData: referenceDataRouter })
