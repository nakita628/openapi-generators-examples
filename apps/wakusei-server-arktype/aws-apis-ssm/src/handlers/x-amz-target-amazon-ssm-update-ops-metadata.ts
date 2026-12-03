import { os } from '@orpc/server'
import { UpdateOpsMetadataRequestSchema, UpdateOpsMetadataResultSchema } from '../components'

export const postXAmzTargetAmazonSSMUpdateOpsMetadata = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.UpdateOpsMetadata',
    description:
      'Amazon Web Services Systems Manager calls this API operation when you edit OpsMetadata in Application Manager.',
    successDescription: 'Success',
  })
  .input(UpdateOpsMetadataRequestSchema)
  .output(UpdateOpsMetadataResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
