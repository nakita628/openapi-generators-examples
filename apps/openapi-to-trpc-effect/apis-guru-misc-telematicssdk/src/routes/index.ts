import { initTRPC } from '@trpc/server'
import { mobilesdkRouter } from './mobilesdk'
import { statisticsRouter } from './statistics'

const t = initTRPC.create()

export const appRouter = t.router({ mobilesdk: mobilesdkRouter, statistics: statisticsRouter })
