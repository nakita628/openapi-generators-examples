import { os } from '@orpc/server'
import {
  GetUnfilteredPartitionMetadataRequestSchema,
  GetUnfilteredPartitionMetadataResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueGetUnfilteredPartitionMetadata = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetUnfilteredPartitionMetadata',
    description:
      '<p>Retrieves partition metadata from the Data Catalog that contains unfiltered metadata.</p> <p>For IAM authorization, the public IAM action associated with this API is <code>glue:GetPartition</code>.</p>',
    successDescription: 'Success',
  })
  .input(GetUnfilteredPartitionMetadataRequestSchema)
  .output(GetUnfilteredPartitionMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
