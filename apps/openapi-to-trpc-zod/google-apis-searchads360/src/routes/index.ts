import { initTRPC } from '@trpc/server'
import { v0Router } from './v0'

const t = initTRPC.create()

export const appRouter = t.router({ v0: v0Router })
