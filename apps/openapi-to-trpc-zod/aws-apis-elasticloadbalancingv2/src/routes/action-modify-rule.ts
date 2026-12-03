import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ActionSchema, RuleConditionSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyRuleRouter = t.router({
  getActionModifyRule: t.procedure
    .input(
      z.object({
        RuleArn: z.string(),
        Conditions: z.array(RuleConditionSchema).exactOptional(),
        Actions: z.array(ActionSchema).exactOptional(),
        Action: z.literal('ModifyRule'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyRule: t.procedure
    .input(z.object({ Action: z.literal('ModifyRule'), Version: z.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
