import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateRuleGroupRequestSchema, UpdateRuleGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112UpdateRuleGroupRouter = t.router({
  postXAmzTargetNetworkFirewall20201112UpdateRuleGroup: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateRuleGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateRuleGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
