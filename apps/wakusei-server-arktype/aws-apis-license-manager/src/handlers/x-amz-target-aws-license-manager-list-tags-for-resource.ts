import { os } from '@orpc/server'
import { ListTagsForResourceRequestSchema, ListTagsForResourceResponseSchema } from '../components'

export const postXAmzTargetAWSLicenseManagerListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.ListTagsForResource',
    description: 'Lists the tags for the specified license configuration.',
    successDescription: 'Success',
  })
  .input(ListTagsForResourceRequestSchema)
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
