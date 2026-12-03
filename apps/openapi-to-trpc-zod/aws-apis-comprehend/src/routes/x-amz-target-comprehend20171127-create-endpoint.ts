import { initTRPC, TRPCError } from '@trpc/server'
import { CreateEndpointRequestSchema, CreateEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127CreateEndpointRouter = t.router({
  postXAmzTargetComprehend20171127CreateEndpoint: t.procedure
    .input(CreateEndpointRequestSchema)
    .output(CreateEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
