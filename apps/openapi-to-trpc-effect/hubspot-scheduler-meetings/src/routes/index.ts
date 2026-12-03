import { initTRPC } from '@trpc/server'
import { schedulerRouter } from './scheduler'

const t = initTRPC.create()

export const appRouter = t.router({ scheduler: schedulerRouter })
