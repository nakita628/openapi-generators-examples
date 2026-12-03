import { initTRPC } from '@trpc/server'
import { indexPhpRouter } from './index-php'
import { ocsRouter } from './ocs'

const t = initTRPC.create()

export const appRouter = t.router({ indexPhp: indexPhpRouter, ocs: ocsRouter })
