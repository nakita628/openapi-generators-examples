import { initTRPC } from '@trpc/server'
import { vRouter } from './v'

const t = initTRPC.create()

export const appRouter = t.router({ v: vRouter })
