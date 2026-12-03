import { initTRPC } from '@trpc/server'
import { netRouter } from './net'

const t = initTRPC.create()

export const appRouter = t.router({ net: netRouter })
