import { initTRPC } from '@trpc/server'
import { nncerRouter } from './nncer'

const t = initTRPC.create()

export const appRouter = t.router({ nncer: nncerRouter })
