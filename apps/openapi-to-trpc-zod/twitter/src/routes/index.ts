import { initTRPC } from '@trpc/server'
import { _2Router } from './2'

const t = initTRPC.create()

export const appRouter = t.router({ _2: _2Router })
