import { initTRPC } from '@trpc/server'
import { _20130401Router } from './20130401'

const t = initTRPC.create()

export const appRouter = t.router({ _20130401: _20130401Router })
