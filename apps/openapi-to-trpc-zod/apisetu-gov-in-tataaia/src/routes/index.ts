import { initTRPC } from '@trpc/server'
import { licerRouter } from './licer'
import { prcptRouter } from './prcpt'

const t = initTRPC.create()

export const appRouter = t.router({ licer: licerRouter, prcpt: prcptRouter })
