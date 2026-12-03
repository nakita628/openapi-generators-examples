import { os } from '@orpc/server'
import {
  DeleteDefenseDocumentRequestSchema,
  DeleteDefenseDocumentResponseSchema,
} from '../components'

export const postDeleteDisputeDefenseDocument = os
  .route({
    method: 'POST',
    path: '/deleteDisputeDefenseDocument',
    tags: ['General'],
    summary: 'Delete a defense document',
    description: 'Deletes a specific dispute defense document that was supplied earlier.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(DeleteDefenseDocumentRequestSchema)
  .output(DeleteDefenseDocumentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
