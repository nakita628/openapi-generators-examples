import { initTRPC, TRPCError } from '@trpc/server'
import { CreateRuleGroupRequestSchema, CreateRuleGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729CreateRuleGroupRouter = t.router({
  postXAmzTargetAWSWAF20190729CreateRuleGroup: t.procedure
    .input(CreateRuleGroupRequestSchema)
    .output(CreateRuleGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
