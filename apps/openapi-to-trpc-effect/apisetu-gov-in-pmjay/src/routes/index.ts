import { initTRPC } from '@trpc/server'
import { pmjayRouter } from './pmjay'

const t = initTRPC.create()

export const appRouter = t.router({ pmjay: pmjayRouter })
