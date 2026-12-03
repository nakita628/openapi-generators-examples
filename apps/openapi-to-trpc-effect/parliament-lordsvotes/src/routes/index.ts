import { initTRPC } from '@trpc/server'
import { dataRouter } from './data'

const t = initTRPC.create()

export const appRouter = t.router({ data: dataRouter })
