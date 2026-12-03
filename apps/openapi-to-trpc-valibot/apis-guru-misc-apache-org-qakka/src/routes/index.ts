import { initTRPC } from '@trpc/server'
import { queuesRouter } from './queues'
import { statusRouter } from './status'

const t = initTRPC.create()

export const appRouter = t.router({ queues: queuesRouter, status: statusRouter })
