import { os } from '@orpc/server'
import {
  BatchDeleteFeaturedResultsSetRequestSchema,
  BatchDeleteFeaturedResultsSetResponseSchema,
} from '../components'

export const postXAmzTargetAWSKendraFrontendServiceBatchDeleteFeaturedResultsSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.BatchDeleteFeaturedResultsSet',
    description:
      "Removes one or more sets of featured results. Features results are placed above all other results for certain queries. If there's an exact match of a query, then one or more specific documents are featured in the search results.",
    successDescription: 'Success',
  })
  .input(BatchDeleteFeaturedResultsSetRequestSchema)
  .output(BatchDeleteFeaturedResultsSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
