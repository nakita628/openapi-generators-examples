import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionListReceiptRuleSetsRouter = t.router({
  getActionListReceiptRuleSets: t.procedure
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        Action: v.literal('ListReceiptRuleSets'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListReceiptRuleSets: t.procedure
    .input(v.object({ Action: v.literal('ListReceiptRuleSets'), Version: v.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
