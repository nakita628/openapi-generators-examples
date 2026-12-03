import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteEndpointRequestSchema, DeleteEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDeleteEndpointRouter = t.router({
  postXAmzTargetAWSEventsDeleteEndpoint: t.procedure
    .input(DeleteEndpointRequestSchema)
    .output(DeleteEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
