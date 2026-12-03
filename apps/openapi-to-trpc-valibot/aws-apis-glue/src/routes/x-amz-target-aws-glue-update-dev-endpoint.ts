import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateDevEndpointRequestSchema, UpdateDevEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateDevEndpointRouter = t.router({
  postXAmzTargetAWSGlueUpdateDevEndpoint: t.procedure
    .input(UpdateDevEndpointRequestSchema)
    .output(UpdateDevEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
