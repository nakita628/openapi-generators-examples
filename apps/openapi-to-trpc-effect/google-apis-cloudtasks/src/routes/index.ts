import { initTRPC } from '@trpc/server'
import { v2beta3Router } from './v2beta3'

const t = initTRPC.create()

export const appRouter = t.router({ v2beta3: v2beta3Router })
