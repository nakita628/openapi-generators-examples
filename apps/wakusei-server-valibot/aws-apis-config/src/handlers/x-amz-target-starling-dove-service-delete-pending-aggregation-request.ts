import { os } from '@orpc/server'
import { DeletePendingAggregationRequestRequestSchema } from '../components'

export const postXAmzTargetStarlingDoveServiceDeletePendingAggregationRequest = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DeletePendingAggregationRequest',
    description:
      'Deletes pending authorization requests for a specified aggregator account in a specified region.',
    successDescription: 'Success',
  })
  .input(DeletePendingAggregationRequestRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
