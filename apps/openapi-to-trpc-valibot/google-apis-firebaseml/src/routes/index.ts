import { initTRPC } from '@trpc/server'
import { v1beta2Router } from './v1beta2'

const t = initTRPC.create()

export const appRouter = t.router({ v1beta2: v1beta2Router })
