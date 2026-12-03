import { initTRPC } from '@trpc/server'
import { participantRouter } from './participant'

const t = initTRPC.create()

export const appRouter = t.router({ participant: participantRouter })
