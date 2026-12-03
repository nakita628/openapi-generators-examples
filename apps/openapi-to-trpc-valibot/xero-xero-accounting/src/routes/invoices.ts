import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        where: v.optional(v.string()),
        order: v.optional(v.string()),
        IDs: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        InvoiceNumbers: v.optional(v.array(v.string())),
        ContactIDs: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        Statuses: v.optional(v.array(v.string())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        includeArchived: v.optional(v.boolean()),
        createdByMyApp: v.optional(v.boolean()),
        unitdp: v.optional(v.pipe(v.number(), v.integer())),
        summaryOnly: v.optional(v.boolean(), false),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        searchTerm: v.optional(v.string()),
      }),
    )
    .output(InvoicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInvoices: t.procedure
    .input(
      v.object({
        summarizeErrors: v.optional(v.boolean(), false),
        unitdp: v.optional(v.pipe(v.number(), v.integer())),
        allowBackorders: v.optional(v.boolean()),
        pagination: v.optional(PaginationSchema),
        Warnings: v.optional(
          v.pipe(
            v.array(ValidationErrorSchema),
            v.description('Displays array of warning messages from the API'),
          ),
        ),
        Invoices: v.optional(v.array(InvoiceSchema)),
      }),
    )
    .output(InvoicesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoices: t.procedure
    .input(
      v.object({
        summarizeErrors: v.optional(v.boolean(), false),
        unitdp: v.optional(v.pipe(v.number(), v.integer())),
        allowBackorders: v.optional(v.boolean()),
        pagination: v.optional(PaginationSchema),
        Warnings: v.optional(
          v.pipe(
            v.array(ValidationErrorSchema),
            v.description('Displays array of warning messages from the API'),
          ),
        ),
        Invoices: v.optional(v.array(InvoiceSchema)),
      }),
    )
    .output(InvoicesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceID: t.procedure
    .input(
      v.object({
        InvoiceID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        unitdp: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(InvoicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceID: t.procedure
    .input(
      v.object({
        InvoiceID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        unitdp: v.optional(v.pipe(v.number(), v.integer())),
        allowBackorders: v.optional(v.boolean()),
        pagination: v.optional(PaginationSchema),
        Warnings: v.optional(
          v.pipe(
            v.array(ValidationErrorSchema),
            v.description('Displays array of warning messages from the API'),
          ),
        ),
        Invoices: v.optional(v.array(InvoiceSchema)),
      }),
    )
    .output(InvoicesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIDPdf: t.procedure
    .input(
      v.object({
        InvoiceID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIDAttachments: t.procedure
    .input(
      v.object({
        InvoiceID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AttachmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIDAttachmentsAttachmentID: t.procedure
    .input(
      v.object({
        InvoiceID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        AttachmentID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIDAttachmentsFileName: t.procedure
    .input(
      v.object({
        InvoiceID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        FileName: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInvoicesInvoiceIDAttachmentsFileName: t.procedure
    .input(
      v.object({
        InvoiceID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        FileName: v.string(),
        IncludeOnline: v.optional(v.boolean(), false),
      }),
    )
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIDAttachmentsFileName: t.procedure
    .input(
      v.object({
        InvoiceID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        FileName: v.string(),
      }),
    )
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIDOnlineInvoice: t.procedure
    .input(
      v.object({
        InvoiceID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OnlineInvoicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoicesInvoiceIDEmail: t.procedure
    .input(
      v.object({
        InvoiceID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        Status: v.optional(
          v.pipe(
            v.string(),
            v.description('Need at least one field to create an empty JSON payload'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoicesInvoiceIDHistory: t.procedure
    .input(
      v.object({
        InvoiceID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInvoicesInvoiceIDHistory: t.procedure
    .input(
      v.object({
        InvoiceID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        HistoryRecords: v.optional(v.array(HistoryRecordSchema)),
      }),
    )
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
