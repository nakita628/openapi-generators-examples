import { os } from '@orpc/server'
import { GetTagsRequestSchema, GetTagsResponseSchema } from '../components'

export const postXAmzTargetAWSInsightsIndexServiceGetTags = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSInsightsIndexService.GetTags',
    description:
      'Queries for available tag keys and tag values for a specified period. You can search the tag values for an arbitrary string. ',
    successDescription: 'Success',
  })
  .input(GetTagsRequestSchema)
  .output(GetTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
