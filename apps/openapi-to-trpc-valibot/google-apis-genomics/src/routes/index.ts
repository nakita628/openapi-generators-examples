import { initTRPC } from '@trpc/server'
import { v2alpha1Router } from './v2alpha1'

const t = initTRPC.create()

export const appRouter = t.router({ v2alpha1: v2alpha1Router })
