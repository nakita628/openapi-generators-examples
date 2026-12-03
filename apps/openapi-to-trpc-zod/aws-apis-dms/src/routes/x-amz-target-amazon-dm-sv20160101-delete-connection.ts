import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteConnectionMessageSchema, DeleteConnectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DeleteConnectionRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DeleteConnection: t.procedure
    .input(DeleteConnectionMessageSchema)
    .output(DeleteConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
