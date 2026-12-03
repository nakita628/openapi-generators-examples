import { os } from '@orpc/server'
import {
  DescribeFeaturedResultsSetRequestSchema,
  DescribeFeaturedResultsSetResponseSchema,
} from '../components'

export const postXAmzTargetAWSKendraFrontendServiceDescribeFeaturedResultsSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.DescribeFeaturedResultsSet',
    description:
      "Gets information about a set of featured results. Features results are placed above all other results for certain queries. If there's an exact match of a query, then one or more specific documents are featured in the search results.",
    successDescription: 'Success',
  })
  .input(DescribeFeaturedResultsSetRequestSchema)
  .output(DescribeFeaturedResultsSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
