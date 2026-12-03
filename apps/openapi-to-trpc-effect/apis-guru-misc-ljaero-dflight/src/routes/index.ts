import { initTRPC } from '@trpc/server'
import { usRouter } from './us'

const t = initTRPC.create()

export const appRouter = t.router({ us: usRouter })
