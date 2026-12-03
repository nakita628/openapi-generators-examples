import { initTRPC } from '@trpc/server'
import { v1beta3Router } from './v1beta3'

const t = initTRPC.create()

export const appRouter = t.router({ v1beta3: v1beta3Router })
