import { initTRPC } from '@trpc/server'
import { skmstRouter } from './skmst'

const t = initTRPC.create()

export const appRouter = t.router({ skmst: skmstRouter })
