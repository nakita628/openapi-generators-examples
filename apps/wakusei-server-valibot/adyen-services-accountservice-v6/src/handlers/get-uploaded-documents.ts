import { os } from '@orpc/server'
import {
  GetUploadedDocumentsRequestSchema,
  GetUploadedDocumentsResponseSchema,
} from '../components'

export const postGetUploadedDocuments = os
  .route({
    method: 'POST',
    path: '/getUploadedDocuments',
    tags: ['Verification'],
    summary: 'Get documents',
    description:
      'Returns documents that were previously uploaded for an account holder. Adyen uses the documents during the [verification process](https://docs.adyen.com/classic-platforms/verification-process).\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(GetUploadedDocumentsRequestSchema)
  .output(GetUploadedDocumentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
