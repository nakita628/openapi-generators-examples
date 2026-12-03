import { os } from '@orpc/server'
import {
  BatchGetAggregateResourceConfigRequestSchema,
  BatchGetAggregateResourceConfigResponseSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceBatchGetAggregateResourceConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.BatchGetAggregateResourceConfig',
    description:
      '<p>Returns the current configuration items for resources that are present in your Config aggregator. The operation also returns a list of resources that are not processed in the current request. If there are no unprocessed resources, the operation returns an empty <code>unprocessedResourceIdentifiers</code> list. </p> <note> <ul> <li> <p>The API does not return results for deleted resources.</p> </li> <li> <p> The API does not return tags and relationships.</p> </li> </ul> </note>',
    successDescription: 'Success',
  })
  .input(BatchGetAggregateResourceConfigRequestSchema)
  .output(BatchGetAggregateResourceConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
