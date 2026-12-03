import { initTRPC } from '@trpc/server'
import { VisualCrossingWebServicesRouter } from './visual-crossing-web-services'

const t = initTRPC.create()

export const appRouter = t.router({ VisualCrossingWebServices: VisualCrossingWebServicesRouter })
