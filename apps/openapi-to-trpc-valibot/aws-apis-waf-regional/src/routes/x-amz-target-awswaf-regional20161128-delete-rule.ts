import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteRuleRequestSchema, DeleteRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128DeleteRuleRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128DeleteRule: t.procedure
    .input(DeleteRuleRequestSchema)
    .output(DeleteRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
