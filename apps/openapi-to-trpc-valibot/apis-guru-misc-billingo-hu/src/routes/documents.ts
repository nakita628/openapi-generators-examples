import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 25),
        block_id: v.optional(v.pipe(v.number(), v.integer())),
        partner_id: v.optional(v.pipe(v.number(), v.integer())),
        payment_method: v.optional(PaymentMethodSchema),
        payment_status: v.optional(PaymentStatusSchema),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        start_number: v.optional(v.pipe(v.number(), v.integer())),
        end_number: v.optional(v.pipe(v.number(), v.integer())),
        start_year: v.optional(v.pipe(v.number(), v.integer())),
        end_year: v.optional(v.pipe(v.number(), v.integer())),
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsIdCancel: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsIdCreateFromProforma: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsIdDownload: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ClientErrorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsIdOnlineSzamla: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(OnlineSzamlaStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsIdPayments: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(PaymentHistorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDocumentsIdPayments: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), body: v.array(PaymentHistorySchema) }))
    .output(v.array(PaymentHistorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocumentsIdPayments: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(PaymentHistorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsIdPublicUrl: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(DocumentPublicUrlSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentsIdSend: t.procedure
    .input(
      v.object({ id: v.pipe(v.number(), v.integer()), emails: v.optional(v.array(v.string())) }),
    )
    .output(SendDocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
