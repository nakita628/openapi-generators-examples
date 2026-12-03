import { initTRPC } from '@trpc/server'
import { cripcRouter } from './cripc'
import { twipcRouter } from './twipc'

const t = initTRPC.create()

export const appRouter = t.router({ cripc: cripcRouter, twipc: twipcRouter })
