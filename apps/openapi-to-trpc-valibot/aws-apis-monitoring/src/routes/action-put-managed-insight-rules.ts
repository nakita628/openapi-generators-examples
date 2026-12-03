import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ManagedRuleSchema } from '../components'

const t = initTRPC.create()

export const ActionPutManagedInsightRulesRouter = t.router({
  getActionPutManagedInsightRules: t.procedure
    .input(
      v.object({
        ManagedRules: v.array(ManagedRuleSchema),
        Action: v.literal('PutManagedInsightRules'),
        Version: v.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutManagedInsightRules: t.procedure
    .input(
      v.object({ Action: v.literal('PutManagedInsightRules'), Version: v.literal('2010-08-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
