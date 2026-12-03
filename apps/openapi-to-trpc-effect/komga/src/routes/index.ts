import { initTRPC } from '@trpc/server'
import { actuatorRouter } from './actuator'
import { apiRouter } from './api'

const t = initTRPC.create()

export const appRouter = t.router({ actuator: actuatorRouter, api: apiRouter })
