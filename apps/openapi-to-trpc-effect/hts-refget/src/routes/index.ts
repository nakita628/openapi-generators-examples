import { initTRPC } from '@trpc/server'
import { sequenceRouter } from './sequence'

const t = initTRPC.create()

export const appRouter = t.router({ sequence: sequenceRouter })
