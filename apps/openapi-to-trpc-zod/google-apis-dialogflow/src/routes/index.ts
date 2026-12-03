import { initTRPC } from '@trpc/server'
import { v3beta1Router } from './v3beta1'

const t = initTRPC.create()

export const appRouter = t.router({ v3beta1: v3beta1Router })
