import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TransactionSchema, TransactionSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const transactionsRouter = t.router({
  getTransactions: t.procedure
    .input(
      z.object({
        balancePlatform: z.string().exactOptional(),
        paymentInstrumentId: z.string().exactOptional(),
        accountHolderId: z.string().exactOptional(),
        balanceAccountId: z.string().exactOptional(),
        cursor: z.string().exactOptional(),
        createdSince: z.iso.datetime({ offset: true }),
        createdUntil: z.iso.datetime({ offset: true }),
        sortOrder: z.enum(['asc', 'desc']).exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(TransactionSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(TransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
