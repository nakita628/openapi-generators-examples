import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  InvoiceRecipientPreflightSchema,
  InvoiceSubmissionEvidenceSchema,
  InvoiceSubmissionResultSchema,
  InvoiceSubmissionSchema,
  PreflightInvoiceRecipientResultSchema,
} from '../components'

const t = initTRPC.create()

export const invoiceSubmissionsRouter = t.router({
  postInvoiceSubmissions: t.procedure
    .input(InvoiceSubmissionSchema)
    .output(InvoiceSubmissionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoiceSubmissionsPreflight: t.procedure
    .input(InvoiceRecipientPreflightSchema)
    .output(PreflightInvoiceRecipientResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoiceSubmissionsGuidEvidence: t.procedure
    .input(z.object({ guid: z.uuid() }))
    .output(InvoiceSubmissionEvidenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
