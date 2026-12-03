import { initTRPC } from '@trpc/server'
import { findRouter } from './find'

const t = initTRPC.create()

export const appRouter = t.router({ find: findRouter })
