import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteRealtimeEndpointInputSchema,
  DeleteRealtimeEndpointOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212DeleteRealtimeEndpointRouter = t.router({
  postXAmzTargetAmazonML20141212DeleteRealtimeEndpoint: t.procedure
    .input(DeleteRealtimeEndpointInputSchema)
    .output(DeleteRealtimeEndpointOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
