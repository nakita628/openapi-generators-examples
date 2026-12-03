import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TransactionTypeSchema, TransactionsSchema } from '../components'

const t = initTRPC.create()

export const transactionsRouter = t.router({
  getTransactions: t.procedure
    .input(
      z.object({
        from: z.string().exactOptional(),
        to: z.string().default('the date-time at which the request is made').exactOptional(),
        account: z.uuid().exactOptional(),
        count: z.int().max(1000).default(100).exactOptional(),
        type: TransactionTypeSchema.exactOptional(),
        request_id: z
          .string()
          .meta({ examples: ['invoice00912345'] })
          .exactOptional(),
        state: z
          .array(z.enum(['created', 'pending', 'completed', 'declined', 'failed', 'reverted']))
          .exactOptional(),
      }),
    )
    .output(TransactionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
