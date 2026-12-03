import { initTRPC } from '@trpc/server'
import { deploymentmanagerRouter } from './deploymentmanager'

const t = initTRPC.create()

export const appRouter = t.router({ deploymentmanager: deploymentmanagerRouter })
