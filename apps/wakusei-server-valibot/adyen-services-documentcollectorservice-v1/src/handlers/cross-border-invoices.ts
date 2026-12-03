import { os } from '@orpc/server'
import { DocumentUploadResponseSchema } from '../components'

export const postCrossBorderInvoices = os
  .route({
    method: 'POST',
    path: '/crossBorderInvoices',
    tags: ['Documents'],
    summary: 'Upload a document',
    description: 'Uploads a document for a merchant account.',
    successStatus: 201,
    successDescription: 'Document uploaded successfully.',
  })
  .output(DocumentUploadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
