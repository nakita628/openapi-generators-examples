import { initTRPC } from '@trpc/server'
import { dpicrRouter } from './dpicr'

const t = initTRPC.create()

export const appRouter = t.router({ dpicr: dpicrRouter })
