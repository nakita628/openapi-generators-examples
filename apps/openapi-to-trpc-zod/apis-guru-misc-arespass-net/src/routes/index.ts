import { initTRPC } from '@trpc/server'
import { aboutRouter } from './about'
import { ecRouter } from './ec'

const t = initTRPC.create()

export const appRouter = t.router({ about: aboutRouter, ec: ecRouter })
