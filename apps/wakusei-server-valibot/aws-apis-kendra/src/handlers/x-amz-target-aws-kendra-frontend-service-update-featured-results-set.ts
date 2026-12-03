import { os } from '@orpc/server'
import {
  UpdateFeaturedResultsSetRequestSchema,
  UpdateFeaturedResultsSetResponseSchema,
} from '../components'

export const postXAmzTargetAWSKendraFrontendServiceUpdateFeaturedResultsSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.UpdateFeaturedResultsSet',
    description:
      'Updates a set of featured results. Features results are placed above all other results for certain queries. You map specific queries to specific documents for featuring in the results. If a query contains an exact match of a query, then one or more specific documents are featured in the search results.',
    successDescription: 'Success',
  })
  .input(UpdateFeaturedResultsSetRequestSchema)
  .output(UpdateFeaturedResultsSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
