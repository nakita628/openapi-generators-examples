import { initTRPC } from '@trpc/server'
import { pushV1PusherServiceRouter } from './push-v1-pusher-service'

const t = initTRPC.create()

export const appRouter = t.router({ pushV1PusherService: pushV1PusherServiceRouter })
