import { initTRPC } from '@trpc/server'
import { walletobjectsRouter } from './walletobjects'

const t = initTRPC.create()

export const appRouter = t.router({ walletobjects: walletobjectsRouter })
