import { initTRPC } from '@trpc/server'
import { _20150101Router } from './20150101'

const t = initTRPC.create()

export const appRouter = t.router({ _20150101: _20150101Router })
