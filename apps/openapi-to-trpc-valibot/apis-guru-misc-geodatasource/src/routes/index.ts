import { initTRPC } from '@trpc/server'
import { cityRouter } from './city'

const t = initTRPC.create()

export const appRouter = t.router({ city: cityRouter })
