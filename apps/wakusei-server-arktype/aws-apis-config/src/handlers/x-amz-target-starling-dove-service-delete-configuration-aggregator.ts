import { os } from '@orpc/server'
import { DeleteConfigurationAggregatorRequestSchema } from '../components'

export const postXAmzTargetStarlingDoveServiceDeleteConfigurationAggregator = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DeleteConfigurationAggregator',
    description:
      'Deletes the specified configuration aggregator and the aggregated data associated with the aggregator.',
    successDescription: 'Success',
  })
  .input(DeleteConfigurationAggregatorRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
