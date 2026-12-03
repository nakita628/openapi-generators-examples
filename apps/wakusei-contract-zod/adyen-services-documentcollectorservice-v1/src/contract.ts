import { oc } from '@orpc/contract'
import { DocumentUploadResponseSchema } from './components'

export const contract = {
  postCrossBorderInvoices: oc
    .route({
      method: 'POST',
      path: '/crossBorderInvoices',
      tags: ['Documents'],
      summary: 'Upload a document',
      description: 'Uploads a document for a merchant account.',
      successStatus: 201,
      successDescription: 'Document uploaded successfully.',
    })
    .output(DocumentUploadResponseSchema),
}
