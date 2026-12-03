import { initTRPC } from '@trpc/server'
import { conversationsRouter } from './conversations'

const t = initTRPC.create()

export const appRouter = t.router({ conversations: conversationsRouter })
