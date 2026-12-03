import { os } from '@orpc/server'
import { ClientLogDocumentResponseDtoSchema } from '../components'

export const postClientLogDocument = os
  .route({
    method: 'POST',
    path: '/ClientLog/Document',
    tags: ['System'],
    summary: 'Upload a document.',
    successDescription: 'Document saved.',
  })
  .output(ClientLogDocumentResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
