import { initTRPC, TRPCError } from '@trpc/server'
import { CreateEndpointRequestSchema, CreateEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsCreateEndpointRouter = t.router({
  postXAmzTargetAWSEventsCreateEndpoint: t.procedure
    .input(CreateEndpointRequestSchema)
    .output(CreateEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
