import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  InvoiceRecipientPreflightSchema,
  InvoiceSubmissionEvidenceSchema,
  InvoiceSubmissionResultSchema,
  InvoiceSubmissionSchema,
  PreflightInvoiceRecipientResultSchema,
} from '../components'

export const postInvoiceSubmissions = os
  .route({
    method: 'POST',
    path: '/invoice_submissions',
    tags: ['InvoiceSubmissions'],
    summary: 'Submit a new invoice',
    description:
      'DEPRECATED. Use the new /document_submissions endpoint. Submit an invoice for delivery.',
    successDescription: 'Success',
  })
  .input(InvoiceSubmissionSchema)
  .output(InvoiceSubmissionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoiceSubmissionsPreflight = os
  .route({
    method: 'POST',
    path: '/invoice_submissions/preflight',
    tags: ['InvoiceSubmissions'],
    summary: 'DEPRECATED. Preflight an invoice recipient',
    description:
      'Deprecated. Use the new /discovery endpoint. Check whether Storecove can deliver an invoice for a list of ids.',
    successDescription: 'Success',
  })
  .input(InvoiceRecipientPreflightSchema)
  .output(PreflightInvoiceRecipientResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvoiceSubmissionsGuidEvidence = os
  .route({
    method: 'GET',
    path: '/invoice_submissions/{guid}/evidence',
    tags: ['InvoiceSubmissions'],
    summary: 'DEPRECATED. Get InvoiceSubmission Evidence',
    description:
      'Deprecated. Use the new /document_submissions/{guid}/evidence endpoint. Get evidence for an InvoiceSubmission by GUID with corresponding status',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
