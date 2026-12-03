import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteWebACLRequestSchema, DeleteWebACLResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729DeleteWebACLRouter = t.router({
  postXAmzTargetAWSWAF20190729DeleteWebACL: t.procedure
    .input(DeleteWebACLRequestSchema)
    .output(DeleteWebACLResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
