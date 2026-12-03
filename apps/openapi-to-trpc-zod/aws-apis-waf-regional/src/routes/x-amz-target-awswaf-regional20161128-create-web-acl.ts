import { initTRPC, TRPCError } from '@trpc/server'
import { CreateWebACLRequestSchema, CreateWebACLResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128CreateWebACLRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128CreateWebACL: t.procedure
    .input(CreateWebACLRequestSchema)
    .output(CreateWebACLResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
