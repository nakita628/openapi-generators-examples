import { initTRPC } from '@trpc/server'
import { _3Router } from './3'

const t = initTRPC.create()

export const appRouter = t.router({ _3: _3Router })
