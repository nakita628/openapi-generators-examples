import { initTRPC } from '@trpc/server'
import { skcerRouter } from './skcer'
import { skmstRouter } from './skmst'

const t = initTRPC.create()

export const appRouter = t.router({ skcer: skcerRouter, skmst: skmstRouter })
