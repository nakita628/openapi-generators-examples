import { initTRPC } from '@trpc/server'
import { servicesRouter } from './services'

const t = initTRPC.create()

export const appRouter = t.router({ services: servicesRouter })
