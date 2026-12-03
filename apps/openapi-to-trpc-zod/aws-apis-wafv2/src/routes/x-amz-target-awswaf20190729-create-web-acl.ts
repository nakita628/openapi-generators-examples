import { initTRPC, TRPCError } from '@trpc/server'
import { CreateWebACLRequestSchema, CreateWebACLResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729CreateWebACLRouter = t.router({
  postXAmzTargetAWSWAF20190729CreateWebACL: t.procedure
    .input(CreateWebACLRequestSchema)
    .output(CreateWebACLResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
