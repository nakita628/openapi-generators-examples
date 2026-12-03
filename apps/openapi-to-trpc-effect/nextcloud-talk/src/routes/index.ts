import { initTRPC } from '@trpc/server'
import { ocsRouter } from './ocs'

const t = initTRPC.create()

export const appRouter = t.router({ ocs: ocsRouter })
