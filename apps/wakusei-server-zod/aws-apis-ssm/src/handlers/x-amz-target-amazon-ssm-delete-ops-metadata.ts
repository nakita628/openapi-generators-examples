import { os } from '@orpc/server'
import { DeleteOpsMetadataRequestSchema, DeleteOpsMetadataResultSchema } from '../components'

export const postXAmzTargetAmazonSSMDeleteOpsMetadata = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DeleteOpsMetadata',
    description: 'Delete OpsMetadata related to an application.',
    successDescription: 'Success',
  })
  .input(DeleteOpsMetadataRequestSchema)
  .output(DeleteOpsMetadataResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
