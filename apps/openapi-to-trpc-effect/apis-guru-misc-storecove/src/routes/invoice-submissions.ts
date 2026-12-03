import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(InvoiceSubmissionSchema))
    .output(Schema.toStandardSchemaV1(InvoiceSubmissionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvoiceSubmissionsPreflight: t.procedure
    .input(Schema.toStandardSchemaV1(InvoiceRecipientPreflightSchema))
    .output(Schema.toStandardSchemaV1(PreflightInvoiceRecipientResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvoiceSubmissionsGuidEvidence: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ guid: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(InvoiceSubmissionEvidenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
