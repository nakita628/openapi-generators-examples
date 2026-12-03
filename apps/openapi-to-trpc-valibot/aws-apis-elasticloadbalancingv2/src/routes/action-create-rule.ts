import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ActionSchema, RuleConditionSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateRuleRouter = t.router({
  getActionCreateRule: t.procedure
    .input(
      v.object({
        ListenerArn: v.string(),
        Conditions: v.array(RuleConditionSchema),
        Priority: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50000)),
        Actions: v.array(ActionSchema),
        Tags: v.optional(v.pipe(v.array(TagSchema), v.minLength(1))),
        Action: v.literal('CreateRule'),
        Version: v.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateRule: t.procedure
    .input(v.object({ Action: v.literal('CreateRule'), Version: v.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
