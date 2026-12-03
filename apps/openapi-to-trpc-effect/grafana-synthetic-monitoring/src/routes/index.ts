import { initTRPC } from '@trpc/server'
import { secretsRouter } from './secrets'

const t = initTRPC.create()

export const appRouter = t.router({ secrets: secretsRouter })
