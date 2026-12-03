import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(WalletCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(WalletCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletGet: t.procedure
    .input(Schema.toStandardSchemaV1(WalletGetRequestSchema))
    .output(Schema.toStandardSchemaV1(WalletGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletList: t.procedure
    .input(Schema.toStandardSchemaV1(WalletListRequestSchema))
    .output(Schema.toStandardSchemaV1(WalletListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletTransactionExecute: t.procedure
    .input(Schema.toStandardSchemaV1(WalletTransactionExecuteRequestSchema))
    .output(Schema.toStandardSchemaV1(WalletTransactionExecuteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletTransactionGet: t.procedure
    .input(Schema.toStandardSchemaV1(WalletTransactionGetRequestSchema))
    .output(Schema.toStandardSchemaV1(WalletTransactionGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletTransactionList: t.procedure
    .input(Schema.toStandardSchemaV1(WalletTransactionListRequestSchema))
    .output(Schema.toStandardSchemaV1(WalletTransactionListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
