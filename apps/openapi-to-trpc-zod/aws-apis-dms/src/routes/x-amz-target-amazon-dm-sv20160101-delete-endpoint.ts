import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteEndpointMessageSchema, DeleteEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DeleteEndpointRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DeleteEndpoint: t.procedure
    .input(DeleteEndpointMessageSchema)
    .output(DeleteEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
