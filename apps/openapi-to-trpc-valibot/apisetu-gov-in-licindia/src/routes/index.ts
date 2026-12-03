import { initTRPC } from '@trpc/server'
import { podocRouter } from './podoc'

const t = initTRPC.create()

export const appRouter = t.router({ podoc: podocRouter })
