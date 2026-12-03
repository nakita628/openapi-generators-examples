import { initTRPC } from '@trpc/server'
import { ingesterV1IngesterServiceRouter } from './ingester-v1-ingester-service'

const t = initTRPC.create()

export const appRouter = t.router({ ingesterV1IngesterService: ingesterV1IngesterServiceRouter })
