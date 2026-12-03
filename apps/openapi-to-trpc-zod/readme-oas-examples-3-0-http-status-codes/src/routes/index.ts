import { initTRPC } from '@trpc/server'
import { statusRouter } from './status'

const t = initTRPC.create()

export const appRouter = t.router({ status: statusRouter })
