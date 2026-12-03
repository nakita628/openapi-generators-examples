import { initTRPC, TRPCError } from '@trpc/server'
import { CreateDevEndpointRequestSchema, CreateDevEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCreateDevEndpointRouter = t.router({
  postXAmzTargetAWSGlueCreateDevEndpoint: t.procedure
    .input(CreateDevEndpointRequestSchema)
    .output(CreateDevEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
