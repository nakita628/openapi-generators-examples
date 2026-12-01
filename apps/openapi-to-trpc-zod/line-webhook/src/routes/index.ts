import { initTRPC } from '@trpc/server'
import { callbackRouter } from './callback'

const t = initTRPC.create()

export const appRouter = t.router({ callback: callbackRouter })
