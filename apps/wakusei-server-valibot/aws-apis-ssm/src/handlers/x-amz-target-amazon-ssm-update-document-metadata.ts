import { os } from '@orpc/server'
import {
  UpdateDocumentMetadataRequestSchema,
  UpdateDocumentMetadataResponseSchema,
} from '../components'

export const postXAmzTargetAmazonSSMUpdateDocumentMetadata = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.UpdateDocumentMetadata',
    description:
      'Updates information related to approval reviews for a specific version of a change template in Change Manager.',
    successDescription: 'Success',
  })
  .input(UpdateDocumentMetadataRequestSchema)
  .output(UpdateDocumentMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
