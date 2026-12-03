import { initTRPC } from '@trpc/server'
import { commerceRouter } from './commerce'

const t = initTRPC.create()

export const appRouter = t.router({ commerce: commerceRouter })
