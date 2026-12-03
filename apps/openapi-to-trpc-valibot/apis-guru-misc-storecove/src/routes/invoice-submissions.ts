import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(
      v.object({
        guid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(InvoiceSubmissionEvidenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
