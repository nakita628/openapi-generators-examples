import { initTRPC, TRPCError } from '@trpc/server'
import { CreateWebACLRequestSchema, CreateWebACLResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824CreateWebACLRouter = t.router({
  postXAmzTargetAWSWAF20150824CreateWebACL: t.procedure
    .input(CreateWebACLRequestSchema)
    .output(CreateWebACLResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
