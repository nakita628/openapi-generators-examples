import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetCrawlersResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetCrawlers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetCrawlers',
    description: 'Retrieves metadata for all crawlers defined in the customer account.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(GetCrawlersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
