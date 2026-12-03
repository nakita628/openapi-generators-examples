import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AttachmentsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  PaginationSchema,
  PurchaseOrderSchema,
  PurchaseOrdersSchema,
  ValidationErrorSchema,
} from '../components'

const t = initTRPC.create()

export const PurchaseOrdersRouter = t.router({
  getPurchaseOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Status: Schema.optionalKey(
            Schema.Literals(['DRAFT', 'SUBMITTED', 'AUTHORISED', 'BILLED', 'DELETED']),
          ),
          DateFrom: Schema.optionalKey(Schema.String),
          DateTo: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PurchaseOrdersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPurchaseOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          summarizeErrors: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          pagination: Schema.optionalKey(PaginationSchema),
          Warnings: Schema.optionalKey(
            Schema.Array(ValidationErrorSchema).annotate({
              description: 'Displays array of warning messages from the API',
            }),
          ),
          PurchaseOrders: Schema.optionalKey(Schema.Array(PurchaseOrderSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PurchaseOrdersSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPurchaseOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          summarizeErrors: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          pagination: Schema.optionalKey(PaginationSchema),
          Warnings: Schema.optionalKey(
            Schema.Array(ValidationErrorSchema).annotate({
              description: 'Displays array of warning messages from the API',
            }),
          ),
          PurchaseOrders: Schema.optionalKey(Schema.Array(PurchaseOrderSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PurchaseOrdersSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPurchaseOrdersPurchaseOrderIDPdf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ PurchaseOrderID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPurchaseOrdersPurchaseOrderID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ PurchaseOrderID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PurchaseOrdersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPurchaseOrdersPurchaseOrderID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PurchaseOrderID: Schema.String.check(Schema.isUUID()),
          pagination: Schema.optionalKey(PaginationSchema),
          Warnings: Schema.optionalKey(
            Schema.Array(ValidationErrorSchema).annotate({
              description: 'Displays array of warning messages from the API',
            }),
          ),
          PurchaseOrders: Schema.optionalKey(Schema.Array(PurchaseOrderSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PurchaseOrdersSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPurchaseOrdersPurchaseOrderNumber: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ PurchaseOrderNumber: Schema.String })))
    .output(Schema.toStandardSchemaV1(PurchaseOrdersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPurchaseOrdersPurchaseOrderIDHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ PurchaseOrderID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HistoryRecordsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPurchaseOrdersPurchaseOrderIDHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PurchaseOrderID: Schema.String.check(Schema.isUUID()),
          HistoryRecords: Schema.optionalKey(Schema.Array(HistoryRecordSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HistoryRecordsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPurchaseOrdersPurchaseOrderIDAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ PurchaseOrderID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPurchaseOrdersPurchaseOrderIDAttachmentsAttachmentID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PurchaseOrderID: Schema.String.check(Schema.isUUID()),
          AttachmentID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPurchaseOrdersPurchaseOrderIDAttachmentsFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PurchaseOrderID: Schema.String.check(Schema.isUUID()),
          FileName: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPurchaseOrdersPurchaseOrderIDAttachmentsFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PurchaseOrderID: Schema.String.check(Schema.isUUID()),
          FileName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPurchaseOrdersPurchaseOrderIDAttachmentsFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PurchaseOrderID: Schema.String.check(Schema.isUUID()),
          FileName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
