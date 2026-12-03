import { initTRPC } from '@trpc/server'
import { ercerRouter } from './ercer'
import { pfdawRouter } from './pfdaw'
import { tpcerRouter } from './tpcer'

const t = initTRPC.create()

export const appRouter = t.router({ ercer: ercerRouter, pfdaw: pfdawRouter, tpcer: tpcerRouter })
