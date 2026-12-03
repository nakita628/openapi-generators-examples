import { initTRPC } from '@trpc/server'
import { _20170829Router } from './20170829'

const t = initTRPC.create()

export const appRouter = t.router({ _20170829: _20170829Router })
