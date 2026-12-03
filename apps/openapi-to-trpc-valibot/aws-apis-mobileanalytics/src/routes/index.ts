import { initTRPC } from '@trpc/server'
import { _20140605Router } from './20140605'

const t = initTRPC.create()

export const appRouter = t.router({ _20140605: _20140605Router })
