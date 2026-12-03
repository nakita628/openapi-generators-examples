import { initTRPC } from '@trpc/server'
import { usersRouter } from './users'

const t = initTRPC.create()

export const appRouter = t.router({ users: usersRouter })
