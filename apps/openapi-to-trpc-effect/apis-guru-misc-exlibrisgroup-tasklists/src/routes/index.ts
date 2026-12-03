import { initTRPC } from '@trpc/server'
import { almawsRouter } from './almaws'

const t = initTRPC.create()

export const appRouter = t.router({ almaws: almawsRouter })
