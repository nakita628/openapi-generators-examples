import { initTRPC } from '@trpc/server'
import { _20130101Router } from './20130101'

const t = initTRPC.create()

export const appRouter = t.router({ _20130101: _20130101Router })
