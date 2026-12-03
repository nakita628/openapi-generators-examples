import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetCrawlersResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetCrawlers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetCrawlers',
    description: 'Retrieves metadata for all crawlers defined in the customer account.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(GetCrawlersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
