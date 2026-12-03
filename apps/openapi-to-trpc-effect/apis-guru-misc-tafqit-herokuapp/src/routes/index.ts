import { initTRPC } from '@trpc/server'
import { convertRouter } from './convert'

const t = initTRPC.create()

export const appRouter = t.router({ convert: convertRouter })
