import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteRuleRouter = t.router({
  getActionDeleteRule: t.procedure
    .input(
      z.object({
        RuleArn: z.string(),
        Action: z.literal('DeleteRule'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteRule: t.procedure
    .input(z.object({ Action: z.literal('DeleteRule'), Version: z.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
