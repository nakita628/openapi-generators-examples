import { initTRPC } from '@trpc/server'
import { binRouter } from './bin'

const t = initTRPC.create()

export const appRouter = t.router({ bin: binRouter })
