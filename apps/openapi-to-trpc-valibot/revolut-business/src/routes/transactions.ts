import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TransactionTypeSchema, TransactionsSchema } from '../components'

const t = initTRPC.create()

export const transactionsRouter = t.router({
  getTransactions: t.procedure
    .input(
      v.object({
        from: v.optional(v.string()),
        to: v.optional(v.string(), 'the date-time at which the request is made'),
        account: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        count: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(1000)), 100),
        type: v.optional(TransactionTypeSchema),
        request_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['invoice00912345'] }))),
        state: v.optional(
          v.array(
            v.picklist(['created', 'pending', 'completed', 'declined', 'failed', 'reverted']),
          ),
        ),
      }),
    )
    .output(TransactionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
