import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AttachmentsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  ManualJournalSchema,
  ManualJournalsSchema,
  PaginationSchema,
  ValidationErrorSchema,
} from '../components'

const t = initTRPC.create()

export const ManualJournalsRouter = t.router({
  getManualJournals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          where: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManualJournalsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putManualJournals: t.procedure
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
          ManualJournals: Schema.optionalKey(Schema.Array(ManualJournalSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManualJournalsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManualJournals: t.procedure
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
          ManualJournals: Schema.optionalKey(Schema.Array(ManualJournalSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManualJournalsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManualJournalsManualJournalID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ManualJournalID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManualJournalsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManualJournalsManualJournalID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ManualJournalID: Schema.String.check(Schema.isUUID()),
          pagination: Schema.optionalKey(PaginationSchema),
          Warnings: Schema.optionalKey(
            Schema.Array(ValidationErrorSchema).annotate({
              description: 'Displays array of warning messages from the API',
            }),
          ),
          ManualJournals: Schema.optionalKey(Schema.Array(ManualJournalSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManualJournalsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManualJournalsManualJournalIDAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ManualJournalID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManualJournalsManualJournalIDAttachmentsAttachmentID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ManualJournalID: Schema.String.check(Schema.isUUID()),
          AttachmentID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManualJournalsManualJournalIDAttachmentsFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ManualJournalID: Schema.String.check(Schema.isUUID()),
          FileName: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putManualJournalsManualJournalIDAttachmentsFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ManualJournalID: Schema.String.check(Schema.isUUID()),
          FileName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManualJournalsManualJournalIDAttachmentsFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ManualJournalID: Schema.String.check(Schema.isUUID()),
          FileName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManualJournalsManualJournalIDHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ManualJournalID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HistoryRecordsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putManualJournalsManualJournalIDHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ManualJournalID: Schema.String.check(Schema.isUUID()),
          HistoryRecords: Schema.optionalKey(Schema.Array(HistoryRecordSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HistoryRecordsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
