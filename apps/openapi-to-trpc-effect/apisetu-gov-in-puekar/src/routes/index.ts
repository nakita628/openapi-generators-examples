import { initTRPC } from '@trpc/server'
import { hscerRouter } from './hscer'

const t = initTRPC.create()

export const appRouter = t.router({ hscer: hscerRouter })
