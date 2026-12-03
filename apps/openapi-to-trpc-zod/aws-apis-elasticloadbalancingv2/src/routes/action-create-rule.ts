import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ActionSchema, RuleConditionSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateRuleRouter = t.router({
  getActionCreateRule: t.procedure
    .input(
      z.object({
        ListenerArn: z.string(),
        Conditions: z.array(RuleConditionSchema),
        Priority: z.int().min(1).max(50000),
        Actions: z.array(ActionSchema),
        Tags: z.array(TagSchema).min(1).exactOptional(),
        Action: z.literal('CreateRule'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateRule: t.procedure
    .input(z.object({ Action: z.literal('CreateRule'), Version: z.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
