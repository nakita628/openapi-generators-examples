import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AttachmentsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  ReceiptSchema,
  ReceiptsSchema,
} from '../components'

const t = initTRPC.create()

export const ReceiptsRouter = t.router({
  getReceipts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          where: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          unitdp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReceiptsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReceipts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          unitdp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Receipts: Schema.optionalKey(Schema.Array(ReceiptSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReceiptsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReceiptsReceiptID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ReceiptID: Schema.String.check(Schema.isUUID()),
          unitdp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReceiptsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReceiptsReceiptID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ReceiptID: Schema.String.check(Schema.isUUID()),
          unitdp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Receipts: Schema.optionalKey(Schema.Array(ReceiptSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReceiptsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReceiptsReceiptIDAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ ReceiptID: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(AttachmentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReceiptsReceiptIDAttachmentsAttachmentID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ReceiptID: Schema.String.check(Schema.isUUID()),
          AttachmentID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReceiptsReceiptIDAttachmentsFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ReceiptID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReceiptsReceiptIDAttachmentsFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ReceiptID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReceiptsReceiptIDAttachmentsFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ReceiptID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReceiptsReceiptIDHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ ReceiptID: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(HistoryRecordsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReceiptsReceiptIDHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ReceiptID: Schema.String.check(Schema.isUUID()),
          HistoryRecords: Schema.optionalKey(Schema.Array(HistoryRecordSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HistoryRecordsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
