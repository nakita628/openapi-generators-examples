import { initTRPC, TRPCError } from '@trpc/server'
import { TestConnectionMessageSchema, TestConnectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101TestConnectionRouter = t.router({
  postXAmzTargetAmazonDMSv20160101TestConnection: t.procedure
    .input(TestConnectionMessageSchema)
    .output(TestConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
