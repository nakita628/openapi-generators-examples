import { initTRPC } from '@trpc/server'
import { _20201120Router } from './20201120'

const t = initTRPC.create()

export const appRouter = t.router({ _20201120: _20201120Router })
