import { os } from '@orpc/server'
import { UpdateAccountHolderResponseSchema, UploadDocumentRequestSchema } from '../components'

export const postUploadDocument = os
  .route({
    method: 'POST',
    path: '/uploadDocument',
    tags: ['Verification'],
    summary: 'Upload a document',
    description:
      'Uploads a document for an account holder. Adyen uses the documents during the [verification process](https://docs.adyen.com/classic-platforms/verification-process).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(UploadDocumentRequestSchema)
  .output(UpdateAccountHolderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
