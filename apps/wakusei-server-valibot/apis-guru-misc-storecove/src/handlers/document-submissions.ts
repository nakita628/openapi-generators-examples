import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      guid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      evidence_type: v.optional(v.picklist(['sending', 'clearing']), 'sending'),
    }),
  )
  .output(DocumentSubmissionEvidenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
