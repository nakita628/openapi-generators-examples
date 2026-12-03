import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateEndpointRequestSchema, UpdateEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127UpdateEndpointRouter = t.router({
  postXAmzTargetComprehend20171127UpdateEndpoint: t.procedure
    .input(UpdateEndpointRequestSchema)
    .output(UpdateEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
