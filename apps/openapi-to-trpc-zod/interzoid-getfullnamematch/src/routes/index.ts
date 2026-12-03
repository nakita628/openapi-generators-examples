import { initTRPC } from '@trpc/server'
import { getfullnamematchRouter } from './getfullnamematch'

const t = initTRPC.create()

export const appRouter = t.router({ getfullnamematch: getfullnamematchRouter })
