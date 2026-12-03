import { initTRPC } from '@trpc/server'
import { queryV1QueryBackendServiceRouter } from './query-v1-query-backend-service'
import { queryV1QueryFrontendServiceRouter } from './query-v1-query-frontend-service'

const t = initTRPC.create()

export const appRouter = t.router({
  queryV1QueryBackendService: queryV1QueryBackendServiceRouter,
  queryV1QueryFrontendService: queryV1QueryFrontendServiceRouter,
})
