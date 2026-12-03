import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RuleArnSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeRulesRouter = t.router({
  getActionDescribeRules: t.procedure
    .input(
      v.object({
        ListenerArn: v.optional(v.string()),
        RuleArns: v.optional(v.array(RuleArnSchema)),
        Marker: v.optional(v.string()),
        PageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(400))),
        Action: v.literal('DescribeRules'),
        Version: v.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeRules: t.procedure
    .input(v.object({ Action: v.literal('DescribeRules'), Version: v.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
