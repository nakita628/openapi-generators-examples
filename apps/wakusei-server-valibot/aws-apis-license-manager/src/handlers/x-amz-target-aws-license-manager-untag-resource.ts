import { os } from '@orpc/server'
import { UntagResourceRequestSchema, UntagResourceResponseSchema } from '../components'

export const postXAmzTargetAWSLicenseManagerUntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.UntagResource',
    description: 'Removes the specified tags from the specified license configuration.',
    successDescription: 'Success',
  })
  .input(UntagResourceRequestSchema)
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
