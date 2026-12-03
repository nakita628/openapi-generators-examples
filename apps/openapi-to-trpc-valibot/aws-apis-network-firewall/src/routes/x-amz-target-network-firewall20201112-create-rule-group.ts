import { initTRPC, TRPCError } from '@trpc/server'
import { CreateRuleGroupRequestSchema, CreateRuleGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112CreateRuleGroupRouter = t.router({
  postXAmzTargetNetworkFirewall20201112CreateRuleGroup: t.procedure
    .input(CreateRuleGroupRequestSchema)
    .output(CreateRuleGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
