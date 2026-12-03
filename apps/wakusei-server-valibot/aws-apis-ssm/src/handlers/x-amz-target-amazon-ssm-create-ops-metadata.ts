import { os } from '@orpc/server'
import { CreateOpsMetadataRequestSchema, CreateOpsMetadataResultSchema } from '../components'

export const postXAmzTargetAmazonSSMCreateOpsMetadata = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.CreateOpsMetadata',
    description:
      'If you create a new application in Application Manager, Amazon Web Services Systems Manager calls this API operation to specify information about the new application, including the application type.',
    successDescription: 'Success',
  })
  .input(CreateOpsMetadataRequestSchema)
  .output(CreateOpsMetadataResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
