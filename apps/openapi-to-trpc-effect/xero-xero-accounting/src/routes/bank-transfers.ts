import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AttachmentsSchema,
  BankTransferDeleteSchema,
  BankTransfersSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
} from '../components'

const t = initTRPC.create()

export const BankTransfersRouter = t.router({
  getBankTransfers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          where: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          includeDeleted: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BankTransfersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBankTransfers: t.procedure
    .input(Schema.toStandardSchemaV1(BankTransfersSchema))
    .output(Schema.toStandardSchemaV1(BankTransfersSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankTransfers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          summarizeErrors: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          BankTransfers: Schema.optionalKey(Schema.Array(BankTransferDeleteSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BankTransfersSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankTransfersBankTransferID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ BankTransferID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BankTransfersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankTransfersBankTransferID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          BankTransferID: Schema.String.check(Schema.isUUID()),
          Status: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('DELETED')),
          ).annotate({ description: 'The status of the bank transfer.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BankTransfersSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankTransfersBankTransferIDAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ BankTransferID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankTransfersBankTransferIDAttachmentsAttachmentID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          BankTransferID: Schema.String.check(Schema.isUUID()),
          AttachmentID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankTransfersBankTransferIDAttachmentsFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          BankTransferID: Schema.String.check(Schema.isUUID()),
          FileName: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBankTransfersBankTransferIDAttachmentsFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          BankTransferID: Schema.String.check(Schema.isUUID()),
          FileName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankTransfersBankTransferIDAttachmentsFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          BankTransferID: Schema.String.check(Schema.isUUID()),
          FileName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankTransfersBankTransferIDHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ BankTransferID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HistoryRecordsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBankTransfersBankTransferIDHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          BankTransferID: Schema.String.check(Schema.isUUID()),
          HistoryRecords: Schema.optionalKey(Schema.Array(HistoryRecordSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HistoryRecordsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
