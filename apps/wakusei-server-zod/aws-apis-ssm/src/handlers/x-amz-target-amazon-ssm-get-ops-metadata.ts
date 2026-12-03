import { os } from '@orpc/server'
import { GetOpsMetadataRequestSchema, GetOpsMetadataResultSchema } from '../components'

export const postXAmzTargetAmazonSSMGetOpsMetadata = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.GetOpsMetadata',
    description: 'View operational metadata related to an application in Application Manager.',
    successDescription: 'Success',
  })
  .input(GetOpsMetadataRequestSchema)
  .output(GetOpsMetadataResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
