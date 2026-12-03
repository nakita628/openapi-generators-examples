import { initTRPC } from '@trpc/server'
import { platformRouter } from './platform'

const t = initTRPC.create()

export const appRouter = t.router({ platform: platformRouter })
