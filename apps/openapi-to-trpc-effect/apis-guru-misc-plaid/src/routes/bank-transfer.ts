import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(BankTransferBalanceGetRequestSchema))
    .output(Schema.toStandardSchemaV1(BankTransferBalanceGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankTransferCancel: t.procedure
    .input(Schema.toStandardSchemaV1(BankTransferCancelRequestSchema))
    .output(Schema.toStandardSchemaV1(BankTransferCancelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankTransferCreate: t.procedure
    .input(Schema.toStandardSchemaV1(BankTransferCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(BankTransferCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankTransferEventList: t.procedure
    .input(Schema.toStandardSchemaV1(BankTransferEventListRequestSchema))
    .output(Schema.toStandardSchemaV1(BankTransferEventListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankTransferEventSync: t.procedure
    .input(Schema.toStandardSchemaV1(BankTransferEventSyncRequestSchema))
    .output(Schema.toStandardSchemaV1(BankTransferEventSyncResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankTransferGet: t.procedure
    .input(Schema.toStandardSchemaV1(BankTransferGetRequestSchema))
    .output(Schema.toStandardSchemaV1(BankTransferGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankTransferList: t.procedure
    .input(Schema.toStandardSchemaV1(BankTransferListRequestSchema))
    .output(Schema.toStandardSchemaV1(BankTransferListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankTransferMigrateAccount: t.procedure
    .input(Schema.toStandardSchemaV1(BankTransferMigrateAccountRequestSchema))
    .output(Schema.toStandardSchemaV1(BankTransferMigrateAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankTransferSweepGet: t.procedure
    .input(Schema.toStandardSchemaV1(BankTransferSweepGetRequestSchema))
    .output(Schema.toStandardSchemaV1(BankTransferSweepGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankTransferSweepList: t.procedure
    .input(Schema.toStandardSchemaV1(BankTransferSweepListRequestSchema))
    .output(Schema.toStandardSchemaV1(BankTransferSweepListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
