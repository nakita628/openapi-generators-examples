import { initTRPC } from '@trpc/server'
import { _20Router } from './20'

const t = initTRPC.create()

export const appRouter = t.router({ _20: _20Router })
