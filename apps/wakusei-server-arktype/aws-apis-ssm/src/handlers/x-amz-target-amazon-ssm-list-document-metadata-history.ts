import { os } from '@orpc/server'
import {
  ListDocumentMetadataHistoryRequestSchema,
  ListDocumentMetadataHistoryResponseSchema,
} from '../components'

export const postXAmzTargetAmazonSSMListDocumentMetadataHistory = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.ListDocumentMetadataHistory',
    description:
      'Information about approval reviews for a version of a change template in Change Manager.',
    successDescription: 'Success',
  })
  .input(ListDocumentMetadataHistoryRequestSchema)
  .output(ListDocumentMetadataHistoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
