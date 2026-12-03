import { initTRPC } from '@trpc/server'
import { shakespeareRouter } from './shakespeare'

const t = initTRPC.create()

export const appRouter = t.router({ shakespeare: shakespeareRouter })
