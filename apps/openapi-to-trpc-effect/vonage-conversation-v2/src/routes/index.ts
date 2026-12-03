import { initTRPC } from '@trpc/server'
import { conversationsRouter } from './conversations'
import { usersRouter } from './users'

const t = initTRPC.create()

export const appRouter = t.router({ conversations: conversationsRouter, users: usersRouter })
