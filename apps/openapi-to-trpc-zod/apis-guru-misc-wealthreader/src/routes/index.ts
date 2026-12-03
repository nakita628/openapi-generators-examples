import { initTRPC } from '@trpc/server'
import { entitiesRouter } from './entities'
import { errorCodesRouter } from './error-codes'

const t = initTRPC.create()

export const appRouter = t.router({ entities: entitiesRouter, errorCodes: errorCodesRouter })
