import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteWebACLRequestSchema, DeleteWebACLResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128DeleteWebACLRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128DeleteWebACL: t.procedure
    .input(DeleteWebACLRequestSchema)
    .output(DeleteWebACLResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
