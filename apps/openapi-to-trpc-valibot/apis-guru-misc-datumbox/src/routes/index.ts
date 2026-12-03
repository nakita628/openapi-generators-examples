import { initTRPC } from '@trpc/server'
import { _10Router } from './10'

const t = initTRPC.create()

export const appRouter = t.router({ _10: _10Router })
