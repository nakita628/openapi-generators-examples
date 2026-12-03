import { os } from '@orpc/server'
import * as z from 'zod'
import { GetCrawlersResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetCrawlers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetCrawlers',
    description: 'Retrieves metadata for all crawlers defined in the customer account.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(GetCrawlersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
