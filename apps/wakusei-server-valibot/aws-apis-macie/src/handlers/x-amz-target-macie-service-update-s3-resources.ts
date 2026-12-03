import { os } from '@orpc/server'
import { UpdateS3ResourcesRequestSchema, UpdateS3ResourcesResultSchema } from '../components'

export const postXAmzTargetMacieServiceUpdateS3Resources = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MacieService.UpdateS3Resources',
    description:
      "(Discontinued) Updates the classification types for the specified S3 resources. If <code>memberAccountId</code> isn't specified, the action updates the classification types of the S3 resources associated with Amazon Macie Classic for the current Macie Classic administrator account. If <code>memberAccountId</code> is specified, the action updates the classification types of the S3 resources associated with Macie Classic for the specified member account.",
    successDescription: 'Success',
  })
  .input(UpdateS3ResourcesRequestSchema)
  .output(UpdateS3ResourcesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
