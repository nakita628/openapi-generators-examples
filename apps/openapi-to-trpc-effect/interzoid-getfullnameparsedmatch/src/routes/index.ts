import { initTRPC } from '@trpc/server'
import { getfullnameparsedmatchRouter } from './getfullnameparsedmatch'

const t = initTRPC.create()

export const appRouter = t.router({ getfullnameparsedmatch: getfullnameparsedmatchRouter })
