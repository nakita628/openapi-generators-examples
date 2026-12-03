import { initTRPC } from '@trpc/server'
import { seldonRouter } from './seldon'

const t = initTRPC.create()

export const appRouter = t.router({ seldon: seldonRouter })
