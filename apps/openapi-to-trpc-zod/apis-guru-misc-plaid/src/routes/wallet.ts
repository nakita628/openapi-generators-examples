import { initTRPC, TRPCError } from '@trpc/server'
import {
  WalletCreateRequestSchema,
  WalletCreateResponseSchema,
  WalletGetRequestSchema,
  WalletGetResponseSchema,
  WalletListRequestSchema,
  WalletListResponseSchema,
  WalletTransactionExecuteRequestSchema,
  WalletTransactionExecuteResponseSchema,
  WalletTransactionGetRequestSchema,
  WalletTransactionGetResponseSchema,
  WalletTransactionListRequestSchema,
  WalletTransactionListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const walletRouter = t.router({
  postWalletCreate: t.procedure
    .input(WalletCreateRequestSchema)
    .output(WalletCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletGet: t.procedure
    .input(WalletGetRequestSchema)
    .output(WalletGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletList: t.procedure
    .input(WalletListRequestSchema)
    .output(WalletListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletTransactionExecute: t.procedure
    .input(WalletTransactionExecuteRequestSchema)
    .output(WalletTransactionExecuteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletTransactionGet: t.procedure
    .input(WalletTransactionGetRequestSchema)
    .output(WalletTransactionGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletTransactionList: t.procedure
    .input(WalletTransactionListRequestSchema)
    .output(WalletTransactionListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
