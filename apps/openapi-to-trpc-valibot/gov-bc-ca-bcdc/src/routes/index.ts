import { initTRPC } from '@trpc/server'
import { actionRouter } from './action'

const t = initTRPC.create()

export const appRouter = t.router({ action: actionRouter })
