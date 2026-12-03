import { initTRPC } from '@trpc/server'
import { uuidRouter } from './uuid'

const t = initTRPC.create()

export const appRouter = t.router({ uuid: uuidRouter })
