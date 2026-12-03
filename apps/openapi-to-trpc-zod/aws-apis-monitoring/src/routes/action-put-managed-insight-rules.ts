import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ManagedRuleSchema } from '../components'

const t = initTRPC.create()

export const ActionPutManagedInsightRulesRouter = t.router({
  getActionPutManagedInsightRules: t.procedure
    .input(
      z.object({
        ManagedRules: z.array(ManagedRuleSchema),
        Action: z.literal('PutManagedInsightRules'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutManagedInsightRules: t.procedure
    .input(
      z.object({ Action: z.literal('PutManagedInsightRules'), Version: z.literal('2010-08-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
