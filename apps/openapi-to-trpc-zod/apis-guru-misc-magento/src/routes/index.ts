import { initTRPC } from '@trpc/server'
import { V1Router } from './v1'

const t = initTRPC.create()

export const appRouter = t.router({ V1: V1Router })
