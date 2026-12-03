import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ClientErrorSchema,
  DocumentInsertSchema,
  DocumentListSchema,
  DocumentPublicUrlSchema,
  DocumentSchema,
  OnlineSzamlaStatusSchema,
  PaymentHistorySchema,
  PaymentMethodSchema,
  PaymentStatusSchema,
  SendDocumentSchema,
} from '../components'

const t = initTRPC.create()

export const documentsRouter = t.router({
  getDocuments: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        per_page: z.int().min(1).max(100).default(25).exactOptional(),
        block_id: z.int().exactOptional(),
        partner_id: z.int().exactOptional(),
        payment_method: PaymentMethodSchema.exactOptional(),
        payment_status: PaymentStatusSchema.exactOptional(),
        start_date: z.iso.date().exactOptional(),
        end_date: z.iso.date().exactOptional(),
        start_number: z.int().exactOptional(),
        end_number: z.int().exactOptional(),
        start_year: z.int().exactOptional(),
        end_year: z.int().exactOptional(),
      }),
    )
    .output(DocumentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocuments: t.procedure
    .input(DocumentInsertSchema)
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsIdCancel: t.procedure
    .input(z.object({ id: z.int() }))
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsIdCreateFromProforma: t.procedure
    .input(z.object({ id: z.int() }))
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsIdDownload: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ClientErrorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsIdOnlineSzamla: t.procedure
    .input(z.object({ id: z.int() }))
    .output(OnlineSzamlaStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsIdPayments: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(PaymentHistorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDocumentsIdPayments: t.procedure
    .input(z.object({ id: z.int(), body: z.array(PaymentHistorySchema) }))
    .output(z.array(PaymentHistorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocumentsIdPayments: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(PaymentHistorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsIdPublicUrl: t.procedure
    .input(z.object({ id: z.int() }))
    .output(DocumentPublicUrlSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsIdSend: t.procedure
    .input(z.object({ id: z.int(), emails: z.array(z.string()).exactOptional() }))
    .output(SendDocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
