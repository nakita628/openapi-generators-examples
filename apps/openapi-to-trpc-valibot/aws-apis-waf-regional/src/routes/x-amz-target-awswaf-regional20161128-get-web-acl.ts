import { initTRPC, TRPCError } from '@trpc/server'
import { GetWebACLRequestSchema, GetWebACLResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetWebACLRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetWebACL: t.procedure
    .input(GetWebACLRequestSchema)
    .output(GetWebACLResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
