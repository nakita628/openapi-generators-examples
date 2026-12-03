import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  WalletTransactionConsumptionsPaginatedSchema,
  WalletTransactionCreateInputSchema,
  WalletTransactionFundingsPaginatedSchema,
  WalletTransactionPaymentUrlSchema,
  WalletTransactionSchema,
  WalletTransactionsSchema,
} from '../components'

const t = initTRPC.create()

export const walletTransactionsRouter = t.router({
  postWalletTransactions: t.procedure
    .input(WalletTransactionCreateInputSchema)
    .output(WalletTransactionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletTransactionsLagoId: t.procedure
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['bb0a27be-51f7-4f4f-aad0-2abc80534c0f'] }) }),
    )
    .output(WalletTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletTransactionsLagoIdPaymentUrl: t.procedure
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(WalletTransactionPaymentUrlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletTransactionsLagoIdConsumptions: t.procedure
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .output(WalletTransactionConsumptionsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletTransactionsLagoIdFundings: t.procedure
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .output(WalletTransactionFundingsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
