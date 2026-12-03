import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteRuleGroupRequestSchema, DeleteRuleGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824DeleteRuleGroupRouter = t.router({
  postXAmzTargetAWSWAF20150824DeleteRuleGroup: t.procedure
    .input(DeleteRuleGroupRequestSchema)
    .output(DeleteRuleGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
