import { initTRPC } from '@trpc/server'
import { discoveryRouter } from './discovery'

const t = initTRPC.create()

export const appRouter = t.router({ discovery: discoveryRouter })
