import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DocumentSubmissionEvidenceSchema,
  DocumentSubmissionResultSchema,
  DocumentSubmissionSchema,
} from '../components'

export const postDocumentSubmissions = os
  .route({
    method: 'POST',
    path: '/document_submissions',
    tags: ['DocumentSubmissions'],
    summary: 'Submit a new document.',
    description:
      'Submit a document for delivery. This endpoint will replaces the /invoice_submissions endpoint which will soon be deprecated.',
    successDescription: 'Success',
  })
  .input(DocumentSubmissionSchema)
  .output(DocumentSubmissionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentSubmissionsGuidEvidenceEvidenceType = os
  .route({
    method: 'GET',
    path: '/document_submissions/{guid}/evidence/{evidence_type}',
    tags: ['DocumentSubmissions'],
    summary: 'Get DocumentSubmission Evidence',
    description: 'Get evidence for a DocumentSubmission by GUID with corresponding status',
    successDescription: 'Success',
  })
  .input(
    z.object({ guid: z.uuid(), evidence_type: z.enum(['sending', 'clearing']).default('sending') }),
  )
  .output(DocumentSubmissionEvidenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
