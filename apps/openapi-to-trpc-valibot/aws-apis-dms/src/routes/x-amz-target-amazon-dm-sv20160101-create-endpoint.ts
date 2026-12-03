import { initTRPC, TRPCError } from '@trpc/server'
import { CreateEndpointMessageSchema, CreateEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101CreateEndpointRouter = t.router({
  postXAmzTargetAmazonDMSv20160101CreateEndpoint: t.procedure
    .input(CreateEndpointMessageSchema)
    .output(CreateEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
