import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AttachmentsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  RepeatingInvoiceSchema,
  RepeatingInvoicesSchema,
} from '../components'

const t = initTRPC.create()

export const RepeatingInvoicesRouter = t.router({
  getRepeatingInvoices: t.procedure
    .input(z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }))
    .output(RepeatingInvoicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepeatingInvoices: t.procedure
    .input(
      z.object({
        summarizeErrors: z.boolean().default(false).exactOptional(),
        RepeatingInvoices: z.array(RepeatingInvoiceSchema).exactOptional(),
      }),
    )
    .output(RepeatingInvoicesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepeatingInvoices: t.procedure
    .input(
      z.object({
        summarizeErrors: z.boolean().default(false).exactOptional(),
        RepeatingInvoices: z.array(RepeatingInvoiceSchema).exactOptional(),
      }),
    )
    .output(RepeatingInvoicesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepeatingInvoicesRepeatingInvoiceID: t.procedure
    .input(z.object({ RepeatingInvoiceID: z.uuid() }))
    .output(RepeatingInvoicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepeatingInvoicesRepeatingInvoiceID: t.procedure
    .input(
      z.object({
        RepeatingInvoiceID: z.uuid(),
        RepeatingInvoices: z.array(RepeatingInvoiceSchema).exactOptional(),
      }),
    )
    .output(RepeatingInvoicesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepeatingInvoicesRepeatingInvoiceIDAttachments: t.procedure
    .input(z.object({ RepeatingInvoiceID: z.uuid() }))
    .output(AttachmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepeatingInvoicesRepeatingInvoiceIDAttachmentsAttachmentID: t.procedure
    .input(z.object({ RepeatingInvoiceID: z.uuid(), AttachmentID: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileName: t.procedure
    .input(z.object({ RepeatingInvoiceID: z.uuid(), FileName: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileName: t.procedure
    .input(z.object({ RepeatingInvoiceID: z.uuid(), FileName: z.string() }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileName: t.procedure
    .input(z.object({ RepeatingInvoiceID: z.uuid(), FileName: z.string() }))
    .output(AttachmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepeatingInvoicesRepeatingInvoiceIDHistory: t.procedure
    .input(z.object({ RepeatingInvoiceID: z.uuid() }))
    .output(HistoryRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepeatingInvoicesRepeatingInvoiceIDHistory: t.procedure
    .input(
      z.object({
        RepeatingInvoiceID: z.uuid(),
        HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
      }),
    )
    .output(HistoryRecordsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
