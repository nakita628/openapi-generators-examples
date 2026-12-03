import { os } from '@orpc/server'
import {
  CreateFeaturedResultsSetRequestSchema,
  CreateFeaturedResultsSetResponseSchema,
} from '../components'

export const postXAmzTargetAWSKendraFrontendServiceCreateFeaturedResultsSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.CreateFeaturedResultsSet',
    description:
      '<p>Creates a set of featured results to display at the top of the search results page. Featured results are placed above all other results for certain queries. You map specific queries to specific documents for featuring in the results. If a query contains an exact match, then one or more specific documents are featured in the search results.</p> <p>You can create up to 50 sets of featured results per index. You can request to increase this limit by contacting <a href="http://aws.amazon.com/contact-us/">Support</a>.</p>',
    successDescription: 'Success',
  })
  .input(CreateFeaturedResultsSetRequestSchema)
  .output(CreateFeaturedResultsSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
