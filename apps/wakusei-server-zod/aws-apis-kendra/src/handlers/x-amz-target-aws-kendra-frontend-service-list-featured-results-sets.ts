import { os } from '@orpc/server'
import {
  ListFeaturedResultsSetsRequestSchema,
  ListFeaturedResultsSetsResponseSchema,
} from '../components'

export const postXAmzTargetAWSKendraFrontendServiceListFeaturedResultsSets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.ListFeaturedResultsSets',
    description:
      "Lists all your sets of featured results for a given index. Features results are placed above all other results for certain queries. If there's an exact match of a query, then one or more specific documents are featured in the search results.",
    successDescription: 'Success',
  })
  .input(ListFeaturedResultsSetsRequestSchema)
  .output(ListFeaturedResultsSetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
