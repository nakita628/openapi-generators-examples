import { os } from '@orpc/server'
import { DeleteAggregationAuthorizationRequestSchema } from '../components'

export const postXAmzTargetStarlingDoveServiceDeleteAggregationAuthorization = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DeleteAggregationAuthorization',
    description:
      'Deletes the authorization granted to the specified configuration aggregator account in a specified region.',
    successDescription: 'Success',
  })
  .input(DeleteAggregationAuthorizationRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
