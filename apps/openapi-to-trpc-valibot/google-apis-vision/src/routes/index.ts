import { initTRPC } from '@trpc/server'
import { v1p1beta1Router } from './v1p1beta1'

const t = initTRPC.create()

export const appRouter = t.router({ v1p1beta1: v1p1beta1Router })
