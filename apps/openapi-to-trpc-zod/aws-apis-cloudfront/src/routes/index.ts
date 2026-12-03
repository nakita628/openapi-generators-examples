import { initTRPC } from '@trpc/server'
import { _20200531Router } from './20200531'

const t = initTRPC.create()

export const appRouter = t.router({ _20200531: _20200531Router })
