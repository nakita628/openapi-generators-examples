import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteRealtimeEndpointInputSchema,
  DeleteRealtimeEndpointOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212DeleteRealtimeEndpointRouter = t.router({
  postXAmzTargetAmazonML20141212DeleteRealtimeEndpoint: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRealtimeEndpointInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteRealtimeEndpointOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
