import { initTRPC } from '@trpc/server'
import { timestagsRouter } from './timestags'

const t = initTRPC.create()

export const appRouter = t.router({ timestags: timestagsRouter })
