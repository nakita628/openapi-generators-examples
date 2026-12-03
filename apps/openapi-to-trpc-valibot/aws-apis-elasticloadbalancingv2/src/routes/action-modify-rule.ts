import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ActionSchema, RuleConditionSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyRuleRouter = t.router({
  getActionModifyRule: t.procedure
    .input(
      v.object({
        RuleArn: v.string(),
        Conditions: v.optional(v.array(RuleConditionSchema)),
        Actions: v.optional(v.array(ActionSchema)),
        Action: v.literal('ModifyRule'),
        Version: v.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyRule: t.procedure
    .input(v.object({ Action: v.literal('ModifyRule'), Version: v.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
