import { initTRPC } from '@trpc/server'
import { _20120925Router } from './20120925'

const t = initTRPC.create()

export const appRouter = t.router({ _20120925: _20120925Router })
