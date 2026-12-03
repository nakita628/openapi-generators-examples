import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        IDs: z.array(z.uuid()).exactOptional(),
        InvoiceNumbers: z.array(z.string()).exactOptional(),
        ContactIDs: z.array(z.uuid()).exactOptional(),
        Statuses: z.array(z.string()).exactOptional(),
        page: z.int().exactOptional(),
        includeArchived: z.boolean().exactOptional(),
        createdByMyApp: z.boolean().exactOptional(),
        unitdp: z.int().exactOptional(),
        summaryOnly: z.boolean().default(false).exactOptional(),
        pageSize: z.int().exactOptional(),
        searchTerm: z.string().exactOptional(),
      }),
    )
    .output(InvoicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInvoices: t.procedure
    .input(
      z.object({
        summarizeErrors: z.boolean().default(false).exactOptional(),
        unitdp: z.int().exactOptional(),
        allowBackorders: z.boolean().exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        Invoices: z.array(InvoiceSchema).exactOptional(),
      }),
    )
    .output(InvoicesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoices: t.procedure
    .input(
      z.object({
        summarizeErrors: z.boolean().default(false).exactOptional(),
        unitdp: z.int().exactOptional(),
        allowBackorders: z.boolean().exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        Invoices: z.array(InvoiceSchema).exactOptional(),
      }),
    )
    .output(InvoicesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceID: t.procedure
    .input(z.object({ InvoiceID: z.uuid(), unitdp: z.int().exactOptional() }))
    .output(InvoicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceID: t.procedure
    .input(
      z.object({
        InvoiceID: z.uuid(),
        unitdp: z.int().exactOptional(),
        allowBackorders: z.boolean().exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        Warnings: z
          .array(ValidationErrorSchema)
          .meta({ description: 'Displays array of warning messages from the API' })
          .exactOptional(),
        Invoices: z.array(InvoiceSchema).exactOptional(),
      }),
    )
    .output(InvoicesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIDPdf: t.procedure.input(z.object({ InvoiceID: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getInvoicesInvoiceIDAttachments: t.procedure
    .input(z.object({ InvoiceID: z.uuid() }))
    .output(AttachmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIDAttachmentsAttachmentID: t.procedure
    .input(z.object({ InvoiceID: z.uuid(), AttachmentID: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIDAttachmentsFileName: t.procedure
    .input(z.object({ InvoiceID: z.uuid(), FileName: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInvoicesInvoiceIDAttachmentsFileName: t.procedure
    .input(
      z.object({
        InvoiceID: z.uuid(),
        FileName: z.string(),
        IncludeOnline: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIDAttachmentsFileName: t.procedure
    .input(z.object({ InvoiceID: z.uuid(), FileName: z.string() }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIDOnlineInvoice: t.procedure
    .input(z.object({ InvoiceID: z.uuid() }))
    .output(OnlineInvoicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIDEmail: t.procedure
    .input(
      z.object({
        InvoiceID: z.uuid(),
        Status: z
          .string()
          .meta({ description: 'Need at least one field to create an empty JSON payload' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIDHistory: t.procedure
    .input(z.object({ InvoiceID: z.uuid() }))
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInvoicesInvoiceIDHistory: t.procedure
    .input(
      z.object({
        InvoiceID: z.uuid(),
        HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
      }),
    )
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
