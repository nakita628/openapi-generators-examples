import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateRealtimeEndpointInputSchema,
  CreateRealtimeEndpointOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212CreateRealtimeEndpointRouter = t.router({
  postXAmzTargetAmazonML20141212CreateRealtimeEndpoint: t.procedure
    .input(Schema.toStandardSchemaV1(CreateRealtimeEndpointInputSchema))
    .output(Schema.toStandardSchemaV1(CreateRealtimeEndpointOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
