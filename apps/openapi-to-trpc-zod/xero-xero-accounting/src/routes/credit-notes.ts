import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AllocationSchema,
  AllocationsSchema,
  AttachmentsSchema,
  CreditNoteSchema,
  CreditNotesSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  PaginationSchema,
  ValidationErrorSchema,
} from '../components'

const t = initTRPC.create()

export const CreditNotesRouter = t.router({
  getCreditNotes: t.procedure
    .input(
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        page: z.int().exactOptional(),
        unitdp: z.int().exactOptional(),
        pageSize: z.int().exactOptional(),
      }),
    )
    .output(CreditNotesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCreditNotes: t.procedure
    .input(
      z.object({
        summarizeErrors: z.boolean().default(false).exactOptional(),
        unitdp: z.int().exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        CreditNotes: z.array(CreditNoteSchema).exactOptional(),
      }),
    )
    .output(CreditNotesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditNotes: t.procedure
    .input(
      z.object({
        summarizeErrors: z.boolean().default(false).exactOptional(),
        unitdp: z.int().exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        CreditNotes: z.array(CreditNoteSchema).exactOptional(),
      }),
    )
    .output(CreditNotesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCreditNotesCreditNoteID: t.procedure
    .input(z.object({ CreditNoteID: z.uuid(), unitdp: z.int().exactOptional() }))
    .output(CreditNotesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditNotesCreditNoteID: t.procedure
    .input(
      z.object({
        CreditNoteID: z.uuid(),
        unitdp: z.int().exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        CreditNotes: z.array(CreditNoteSchema).exactOptional(),
      }),
    )
    .output(CreditNotesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCreditNotesCreditNoteIDAttachments: t.procedure
    .input(z.object({ CreditNoteID: z.uuid() }))
    .output(AttachmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCreditNotesCreditNoteIDAttachmentsAttachmentID: t.procedure
    .input(z.object({ CreditNoteID: z.uuid(), AttachmentID: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCreditNotesCreditNoteIDAttachmentsFileName: t.procedure
    .input(z.object({ CreditNoteID: z.uuid(), FileName: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCreditNotesCreditNoteIDAttachmentsFileName: t.procedure
    .input(
      z.object({
        CreditNoteID: z.uuid(),
        FileName: z.string(),
        IncludeOnline: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditNotesCreditNoteIDAttachmentsFileName: t.procedure
    .input(z.object({ CreditNoteID: z.uuid(), FileName: z.string() }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCreditNotesCreditNoteIDPdf: t.procedure
    .input(z.object({ CreditNoteID: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCreditNotesCreditNoteIDAllocations: t.procedure
    .input(
      z.object({
        CreditNoteID: z.uuid(),
        summarizeErrors: z.boolean().default(false).exactOptional(),
        Allocations: z.array(AllocationSchema).exactOptional(),
      }),
    )
    .output(AllocationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCreditNotesCreditNoteIDAllocationsAllocationID: t.procedure
    .input(z.object({ CreditNoteID: z.uuid(), AllocationID: z.uuid() }))
    .output(AllocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCreditNotesCreditNoteIDHistory: t.procedure
    .input(z.object({ CreditNoteID: z.uuid() }))
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCreditNotesCreditNoteIDHistory: t.procedure
    .input(
      z.object({
        CreditNoteID: z.uuid(),
        HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
      }),
    )
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
