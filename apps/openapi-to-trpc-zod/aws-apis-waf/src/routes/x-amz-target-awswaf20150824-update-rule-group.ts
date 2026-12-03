import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateRuleGroupRequestSchema, UpdateRuleGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824UpdateRuleGroupRouter = t.router({
  postXAmzTargetAWSWAF20150824UpdateRuleGroup: t.procedure
    .input(UpdateRuleGroupRequestSchema)
    .output(UpdateRuleGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
