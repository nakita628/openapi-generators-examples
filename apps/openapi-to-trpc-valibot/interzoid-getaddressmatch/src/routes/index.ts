import { initTRPC } from '@trpc/server'
import { getaddressmatchRouter } from './getaddressmatch'

const t = initTRPC.create()

export const appRouter = t.router({ getaddressmatch: getaddressmatchRouter })
