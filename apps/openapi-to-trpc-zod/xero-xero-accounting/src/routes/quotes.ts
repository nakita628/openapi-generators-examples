import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AttachmentsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  QuoteSchema,
  QuotesSchema,
} from '../components'

const t = initTRPC.create()

export const QuotesRouter = t.router({
  getQuotes: t.procedure
    .input(
      z.object({
        DateFrom: z.iso.date().exactOptional(),
        DateTo: z.iso.date().exactOptional(),
        ExpiryDateFrom: z.iso.date().exactOptional(),
        ExpiryDateTo: z.iso.date().exactOptional(),
        ContactID: z.uuid().exactOptional(),
        Status: z.string().exactOptional(),
        page: z.int().exactOptional(),
        order: z.string().exactOptional(),
        QuoteNumber: z.string().exactOptional(),
      }),
    )
    .output(QuotesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuotes: t.procedure
    .input(
      z.object({
        summarizeErrors: z.boolean().default(false).exactOptional(),
        Quotes: z.array(QuoteSchema).exactOptional(),
      }),
    )
    .output(QuotesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotes: t.procedure
    .input(
      z.object({
        summarizeErrors: z.boolean().default(false).exactOptional(),
        Quotes: z.array(QuoteSchema).exactOptional(),
      }),
    )
    .output(QuotesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotesQuoteID: t.procedure
    .input(z.object({ QuoteID: z.uuid() }))
    .output(QuotesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteID: t.procedure
    .input(z.object({ QuoteID: z.uuid(), Quotes: z.array(QuoteSchema).exactOptional() }))
    .output(QuotesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotesQuoteIDHistory: t.procedure
    .input(z.object({ QuoteID: z.uuid() }))
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuotesQuoteIDHistory: t.procedure
    .input(
      z.object({ QuoteID: z.uuid(), HistoryRecords: z.array(HistoryRecordSchema).exactOptional() }),
    )
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotesQuoteIDPdf: t.procedure.input(z.object({ QuoteID: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQuotesQuoteIDAttachments: t.procedure
    .input(z.object({ QuoteID: z.uuid() }))
    .output(AttachmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotesQuoteIDAttachmentsAttachmentID: t.procedure
    .input(z.object({ QuoteID: z.uuid(), AttachmentID: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuotesQuoteIDAttachmentsFileName: t.procedure
    .input(z.object({ QuoteID: z.uuid(), FileName: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQuotesQuoteIDAttachmentsFileName: t.procedure
    .input(z.object({ QuoteID: z.uuid(), FileName: z.string() }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuotesQuoteIDAttachmentsFileName: t.procedure
    .input(z.object({ QuoteID: z.uuid(), FileName: z.string() }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
