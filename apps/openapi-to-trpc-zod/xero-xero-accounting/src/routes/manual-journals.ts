import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        page: z.int().exactOptional(),
        pageSize: z.int().exactOptional(),
      }),
    )
    .output(ManualJournalsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putManualJournals: t.procedure
    .input(
      z.object({
        summarizeErrors: z.boolean().default(false).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        ManualJournals: z.array(ManualJournalSchema).exactOptional(),
      }),
    )
    .output(ManualJournalsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManualJournals: t.procedure
    .input(
      z.object({
        summarizeErrors: z.boolean().default(false).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        ManualJournals: z.array(ManualJournalSchema).exactOptional(),
      }),
    )
    .output(ManualJournalsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManualJournalsManualJournalID: t.procedure
    .input(z.object({ ManualJournalID: z.uuid() }))
    .output(ManualJournalsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManualJournalsManualJournalID: t.procedure
    .input(
      z.object({
        ManualJournalID: z.uuid(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        ManualJournals: z.array(ManualJournalSchema).exactOptional(),
      }),
    )
    .output(ManualJournalsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManualJournalsManualJournalIDAttachments: t.procedure
    .input(z.object({ ManualJournalID: z.uuid() }))
    .output(AttachmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManualJournalsManualJournalIDAttachmentsAttachmentID: t.procedure
    .input(z.object({ ManualJournalID: z.uuid(), AttachmentID: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManualJournalsManualJournalIDAttachmentsFileName: t.procedure
    .input(z.object({ ManualJournalID: z.uuid(), FileName: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putManualJournalsManualJournalIDAttachmentsFileName: t.procedure
    .input(z.object({ ManualJournalID: z.uuid(), FileName: z.string() }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postManualJournalsManualJournalIDAttachmentsFileName: t.procedure
    .input(z.object({ ManualJournalID: z.uuid(), FileName: z.string() }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManualJournalsManualJournalIDHistory: t.procedure
    .input(z.object({ ManualJournalID: z.uuid() }))
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putManualJournalsManualJournalIDHistory: t.procedure
    .input(
      z.object({
        ManualJournalID: z.uuid(),
        HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
      }),
    )
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
