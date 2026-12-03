import { initTRPC } from '@trpc/server'
import { v1p7beta1Router } from './v1p7beta1'

const t = initTRPC.create()

export const appRouter = t.router({ v1p7beta1: v1p7beta1Router })
