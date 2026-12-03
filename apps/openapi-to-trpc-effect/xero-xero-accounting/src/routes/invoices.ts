import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AttachmentsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  InvoiceSchema,
  InvoicesSchema,
  OnlineInvoicesSchema,
  PaginationSchema,
  ValidationErrorSchema,
} from '../components'

const t = initTRPC.create()

export const InvoicesRouter = t.router({
  getInvoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          where: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          IDs: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          InvoiceNumbers: Schema.optionalKey(Schema.Array(Schema.String)),
          ContactIDs: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          Statuses: Schema.optionalKey(Schema.Array(Schema.String)),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          includeArchived: Schema.optionalKey(Schema.Boolean),
          createdByMyApp: Schema.optionalKey(Schema.Boolean),
          unitdp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          summaryOnly: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          searchTerm: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoicesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInvoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          summarizeErrors: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          unitdp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          allowBackorders: Schema.optionalKey(Schema.Boolean),
          pagination: Schema.optionalKey(PaginationSchema),
          Warnings: Schema.optionalKey(
            Schema.Array(ValidationErrorSchema).annotate({
              description: 'Displays array of warning messages from the API',
            }),
          ),
          Invoices: Schema.optionalKey(Schema.Array(InvoiceSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoicesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          summarizeErrors: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          unitdp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          allowBackorders: Schema.optionalKey(Schema.Boolean),
          pagination: Schema.optionalKey(PaginationSchema),
          Warnings: Schema.optionalKey(
            Schema.Array(ValidationErrorSchema).annotate({
              description: 'Displays array of warning messages from the API',
            }),
          ),
          Invoices: Schema.optionalKey(Schema.Array(InvoiceSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoicesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InvoiceID: Schema.String.check(Schema.isUUID()),
          unitdp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoicesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InvoiceID: Schema.String.check(Schema.isUUID()),
          unitdp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          allowBackorders: Schema.optionalKey(Schema.Boolean),
          pagination: Schema.optionalKey(PaginationSchema),
          Warnings: Schema.optionalKey(
            Schema.Array(ValidationErrorSchema).annotate({
              description: 'Displays array of warning messages from the API',
            }),
          ),
          Invoices: Schema.optionalKey(Schema.Array(InvoiceSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoicesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIDPdf: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ InvoiceID: Schema.String.check(Schema.isUUID()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIDAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ InvoiceID: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(AttachmentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIDAttachmentsAttachmentID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InvoiceID: Schema.String.check(Schema.isUUID()),
          AttachmentID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIDAttachmentsFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ InvoiceID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInvoicesInvoiceIDAttachmentsFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InvoiceID: Schema.String.check(Schema.isUUID()),
          FileName: Schema.String,
          IncludeOnline: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIDAttachmentsFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ InvoiceID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIDOnlineInvoice: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ InvoiceID: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(OnlineInvoicesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIDEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InvoiceID: Schema.String.check(Schema.isUUID()),
          Status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Need at least one field to create an empty JSON payload',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIDHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ InvoiceID: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(HistoryRecordsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInvoicesInvoiceIDHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InvoiceID: Schema.String.check(Schema.isUUID()),
          HistoryRecords: Schema.optionalKey(Schema.Array(HistoryRecordSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HistoryRecordsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
