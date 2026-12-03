import { initTRPC, TRPCError } from '@trpc/server'
import { ModifyEndpointMessageSchema, ModifyEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101ModifyEndpointRouter = t.router({
  postXAmzTargetAmazonDMSv20160101ModifyEndpoint: t.procedure
    .input(ModifyEndpointMessageSchema)
    .output(ModifyEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
