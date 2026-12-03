import { initTRPC } from '@trpc/server'
import { _20200801Router } from './20200801'

const t = initTRPC.create()

export const appRouter = t.router({ _20200801: _20200801Router })
