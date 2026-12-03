import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ guid: type('string.uuid') }))
  .output(InvoiceSubmissionEvidenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
