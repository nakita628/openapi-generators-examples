import { initTRPC } from '@trpc/server'
import { api2Router } from './api2'

const t = initTRPC.create()

export const appRouter = t.router({ api2: api2Router })
