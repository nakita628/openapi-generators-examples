import { initTRPC } from '@trpc/server'
import { segmentsRouter } from './segments'
import { sessionsRouter } from './sessions'

const t = initTRPC.create()

export const appRouter = t.router({ segments: segmentsRouter, sessions: sessionsRouter })
