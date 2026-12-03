import { os } from '@orpc/server'
import { TagResourceRequestSchema, TagResourceResponseSchema } from '../components'

export const postXAmzTargetAWSLicenseManagerTagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.TagResource',
    description: 'Adds the specified tags to the specified license configuration.',
    successDescription: 'Success',
  })
  .input(TagResourceRequestSchema)
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
