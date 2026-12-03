import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteRuleRouter = t.router({
  getActionDeleteRule: t.procedure
    .input(
      v.object({
        RuleArn: v.string(),
        Action: v.literal('DeleteRule'),
        Version: v.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteRule: t.procedure
    .input(v.object({ Action: v.literal('DeleteRule'), Version: v.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
