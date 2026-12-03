import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccountTransactionsResponseSchema } from '../components'

const t = initTRPC.create()

export const accountTransactionsRouter = t.router({
  getAccountTransactions: t.procedure
    .input(
      z.object({
        accountingBasis: z.enum(['ACCRUAL', 'CASH']).exactOptional(),
        startDate: z.iso.date().exactOptional(),
        endDate: z.iso.date().exactOptional(),
        accountIds: z.array(z.uuid()).min(1).max(20).exactOptional(),
        class: z
          .array(z.enum(['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE']))
          .exactOptional(),
        type: z.array(z.string()).exactOptional(),
        systemAccountCodes: z.array(z.string()).exactOptional(),
        include: z.array(z.literal('trackingCategories')).exactOptional(),
        maxJournalNumber: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(AccountTransactionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
