import { os } from '@orpc/server'
import { DeleteStoredQueryRequestSchema, DeleteStoredQueryResponseSchema } from '../components'

export const postXAmzTargetStarlingDoveServiceDeleteStoredQuery = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DeleteStoredQuery',
    description:
      'Deletes the stored query for a single Amazon Web Services account and a single Amazon Web Services Region.',
    successDescription: 'Success',
  })
  .input(DeleteStoredQueryRequestSchema)
  .output(DeleteStoredQueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
