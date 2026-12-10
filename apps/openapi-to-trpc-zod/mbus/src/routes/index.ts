import { initTRPC } from '@trpc/server'
import { mbusRouter } from './mbus'

const t = initTRPC.create()

export const appRouter = t.router({ mbus: mbusRouter })
