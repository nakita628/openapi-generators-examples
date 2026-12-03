import { os } from '@orpc/server'
import { CreateTagsRequestSchema, CreateTagsResponseSchema } from '../components'

export const postXAmzTargetAWSPoseidonServiceV20151101CreateTags = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateTags',
    description:
      '<p>Creates one or more tags for configuration items. Tags are metadata that help you categorize IT assets. This API accepts a list of multiple configuration items.</p> <important> <p>Do not store sensitive information (like personal data) in tags.</p> </important>',
    successDescription: 'Success',
  })
  .input(CreateTagsRequestSchema)
  .output(CreateTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
