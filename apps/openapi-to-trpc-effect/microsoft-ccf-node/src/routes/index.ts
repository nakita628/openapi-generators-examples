import { initTRPC } from '@trpc/server'
import { nodeRouter } from './node'

const t = initTRPC.create()

export const appRouter = t.router({ node: nodeRouter })
