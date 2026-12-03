import { initTRPC } from '@trpc/server'
import { phcerRouter } from './phcer'
import { rpcerRouter } from './rpcer'

const t = initTRPC.create()

export const appRouter = t.router({ phcer: phcerRouter, rpcer: rpcerRouter })
