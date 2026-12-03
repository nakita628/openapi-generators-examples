import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { WriteGetObjectResponseXAmzRequestRouteXAmzRequestTokenRouter } from './write-get-object-response-x-amz-request-route-x-amz-request-token'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  WriteGetObjectResponseXAmzRequestRouteXAmzRequestToken:
    WriteGetObjectResponseXAmzRequestRouteXAmzRequestTokenRouter,
})
