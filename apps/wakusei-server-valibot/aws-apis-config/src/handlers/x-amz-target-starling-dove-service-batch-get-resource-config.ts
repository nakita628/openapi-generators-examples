import { os } from '@orpc/server'
import {
  BatchGetResourceConfigRequestSchema,
  BatchGetResourceConfigResponseSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceBatchGetResourceConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.BatchGetResourceConfig',
    description:
      '<p>Returns the <code>BaseConfigurationItem</code> for one or more requested resources. The operation also returns a list of resources that are not processed in the current request. If there are no unprocessed resources, the operation returns an empty unprocessedResourceKeys list. </p> <note> <ul> <li> <p>The API does not return results for deleted resources.</p> </li> <li> <p> The API does not return any tags for the requested resources. This information is filtered out of the supplementaryConfiguration section of the API response.</p> </li> </ul> </note>',
    successDescription: 'Success',
  })
  .input(BatchGetResourceConfigRequestSchema)
  .output(BatchGetResourceConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
