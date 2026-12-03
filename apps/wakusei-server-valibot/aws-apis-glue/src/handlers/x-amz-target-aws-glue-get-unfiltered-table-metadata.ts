import { os } from '@orpc/server'
import {
  GetUnfilteredTableMetadataRequestSchema,
  GetUnfilteredTableMetadataResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueGetUnfilteredTableMetadata = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetUnfilteredTableMetadata',
    description:
      '<p>Retrieves table metadata from the Data Catalog that contains unfiltered metadata.</p> <p>For IAM authorization, the public IAM action associated with this API is <code>glue:GetTable</code>.</p>',
    successDescription: 'Success',
  })
  .input(GetUnfilteredTableMetadataRequestSchema)
  .output(GetUnfilteredTableMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
