import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DocumentUploadPathSchema,
  DocumentUploadStatusGuidListSchema,
  DocumentUploadStatusReportSchema,
  DocumentUploadStatusSchema,
} from '../components'

export const postUploads = os
  .route({
    method: 'POST',
    path: '/uploads',
    tags: ['VBA Documents'],
    summary: 'Get a location for subsequent document upload PUT request',
    successStatus: 202,
    successDescription: 'Accepted. Location generated',
  })
  .output(v.object({ data: DocumentUploadPathSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUploadsReport = os
  .route({
    method: 'POST',
    path: '/uploads/report',
    tags: ['VBA Documents'],
    summary: 'Get a bulk status report for a list of previous uploads',
    successDescription: 'Upload status report retrieved successfully',
  })
  .input(DocumentUploadStatusGuidListSchema)
  .output(v.object({ data: DocumentUploadStatusReportSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUploadsValidateDocument = os
  .route({
    method: 'POST',
    path: '/uploads/validate_document',
    tags: ['VBA Documents'],
    summary: 'Validate an individual document against system file requirements',
    description:
      'Using this endpoint will decrease the likelihood of errors associated with individual documents during\nthe submission process. Validations performed:\n* Document is a valid PDF (Note: `Content-Type` header value must be "application/pdf")\n* Document does not have a user password (an owner password is acceptable)\n* File size does not exceed 100 MB\n* Page size does not exceed 21" x 21"\n\nEach PDF document is sent as a direct file upload. The request body should contain nothing other than the document in\nbinary format. Binary multipart/form-data encoding is not supported. This endpoint does NOT validate metadata in JSON\nformat.\n\nThis endpoint does NOT initiate the claims intake process or submit data to that process. After using this endpoint,\nindividual PDF documents can be combined and submitted as a payload using PUT `/path`.\n\nA `200` response confirms that the individual document provided passes the system requirements.\n\nA `422` response indicates one or more problems with the document that should be resolved before submitting it in the\nfull document submission payload.\n',
    successDescription: 'Document passed system requirements',
  })
  .output(
    v.partial(
      v.object({
        data: v.partial(
          v.object({
            attributes: v.partial(
              v.object({ status: v.pipe(v.string(), v.metadata({ examples: ['valid'] })) }),
            ),
            type: v.pipe(
              v.string(),
              v.description('schema type'),
              v.metadata({ examples: ['documentValidation'] }),
            ),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUploadsId = os
  .route({
    method: 'GET',
    path: '/uploads/{id}',
    tags: ['VBA Documents'],
    summary: 'Get status for a previous benefits document upload',
    successDescription: 'Upload status retrieved successfully',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.object({ data: DocumentUploadStatusSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUploadsIdDownload = os
  .route({
    method: 'GET',
    path: '/uploads/{id}/download',
    tags: ['VBA Documents'],
    summary: 'Download zip of "what the server sees"',
    description:
      'An endpoint that will allow you to see exactly what the server sees. We split apart all submitted docs and metadata and zip the file to make it available to you to help with debugging purposes. Files are deleted after 10 days. Only available in testing environments, not production.',
    successDescription: 'Zip file with the contents of your payload as parsed by our server',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
