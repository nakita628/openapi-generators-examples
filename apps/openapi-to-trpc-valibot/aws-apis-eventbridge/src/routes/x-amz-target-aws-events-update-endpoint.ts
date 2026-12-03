import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateEndpointRequestSchema, UpdateEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsUpdateEndpointRouter = t.router({
  postXAmzTargetAWSEventsUpdateEndpoint: t.procedure
    .input(UpdateEndpointRequestSchema)
    .output(UpdateEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
