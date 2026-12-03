import { initTRPC, TRPCError } from '@trpc/server'
import {
  BankTransferBalanceGetRequestSchema,
  BankTransferBalanceGetResponseSchema,
  BankTransferCancelRequestSchema,
  BankTransferCancelResponseSchema,
  BankTransferCreateRequestSchema,
  BankTransferCreateResponseSchema,
  BankTransferEventListRequestSchema,
  BankTransferEventListResponseSchema,
  BankTransferEventSyncRequestSchema,
  BankTransferEventSyncResponseSchema,
  BankTransferGetRequestSchema,
  BankTransferGetResponseSchema,
  BankTransferListRequestSchema,
  BankTransferListResponseSchema,
  BankTransferMigrateAccountRequestSchema,
  BankTransferMigrateAccountResponseSchema,
  BankTransferSweepGetRequestSchema,
  BankTransferSweepGetResponseSchema,
  BankTransferSweepListRequestSchema,
  BankTransferSweepListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const bankTransferRouter = t.router({
  postBankTransferBalanceGet: t.procedure
    .input(BankTransferBalanceGetRequestSchema)
    .output(BankTransferBalanceGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankTransferCancel: t.procedure
    .input(BankTransferCancelRequestSchema)
    .output(BankTransferCancelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankTransferCreate: t.procedure
    .input(BankTransferCreateRequestSchema)
    .output(BankTransferCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankTransferEventList: t.procedure
    .input(BankTransferEventListRequestSchema)
    .output(BankTransferEventListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankTransferEventSync: t.procedure
    .input(BankTransferEventSyncRequestSchema)
    .output(BankTransferEventSyncResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankTransferGet: t.procedure
    .input(BankTransferGetRequestSchema)
    .output(BankTransferGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankTransferList: t.procedure
    .input(BankTransferListRequestSchema)
    .output(BankTransferListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankTransferMigrateAccount: t.procedure
    .input(BankTransferMigrateAccountRequestSchema)
    .output(BankTransferMigrateAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankTransferSweepGet: t.procedure
    .input(BankTransferSweepGetRequestSchema)
    .output(BankTransferSweepGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankTransferSweepList: t.procedure
    .input(BankTransferSweepListRequestSchema)
    .output(BankTransferSweepListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
