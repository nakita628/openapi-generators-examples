import { initTRPC } from '@trpc/server'
import { anythingRouter } from './anything'
import { statusRouter } from './status'

const t = initTRPC.create()

export const appRouter = t.router({ anything: anythingRouter, status: statusRouter })
