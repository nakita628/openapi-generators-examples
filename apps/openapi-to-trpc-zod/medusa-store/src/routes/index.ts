import { initTRPC } from '@trpc/server'
import { authRouter } from './auth'
import { storeRouter } from './store'

const t = initTRPC.create()

export const appRouter = t.router({ auth: authRouter, store: storeRouter })
