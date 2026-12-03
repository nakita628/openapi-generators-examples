import { initTRPC, TRPCError } from '@trpc/server'
import { AssociateWebACLRequestSchema, AssociateWebACLResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128AssociateWebACLRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128AssociateWebACL: t.procedure
    .input(AssociateWebACLRequestSchema)
    .output(AssociateWebACLResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
