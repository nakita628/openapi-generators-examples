import { initTRPC } from '@trpc/server'
import { identitypoolsRouter } from './identitypools'

const t = initTRPC.create()

export const appRouter = t.router({ identitypools: identitypoolsRouter })
