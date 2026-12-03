import { initTRPC } from '@trpc/server'
import { authRouter } from './auth'
import { scrobbleRouter } from './scrobble'
import { userRouter } from './user'

const t = initTRPC.create()

export const appRouter = t.router({ auth: authRouter, scrobble: scrobbleRouter, user: userRouter })
