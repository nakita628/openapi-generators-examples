import { initTRPC } from '@trpc/server'
import { versionsRouter } from './versions'

const t = initTRPC.create()

export const appRouter = t.router({ versions: versionsRouter })
