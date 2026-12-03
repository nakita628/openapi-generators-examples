import { initTRPC, TRPCError } from '@trpc/server'
import { DisassociateWebACLRequestSchema, DisassociateWebACLResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729DisassociateWebACLRouter = t.router({
  postXAmzTargetAWSWAF20190729DisassociateWebACL: t.procedure
    .input(DisassociateWebACLRequestSchema)
    .output(DisassociateWebACLResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
