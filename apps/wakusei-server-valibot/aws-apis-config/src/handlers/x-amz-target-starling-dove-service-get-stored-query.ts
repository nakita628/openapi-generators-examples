import { os } from '@orpc/server'
import { GetStoredQueryRequestSchema, GetStoredQueryResponseSchema } from '../components'

export const postXAmzTargetStarlingDoveServiceGetStoredQuery = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.GetStoredQuery',
    description: 'Returns the details of a specific stored query.',
    successDescription: 'Success',
  })
  .input(GetStoredQueryRequestSchema)
  .output(GetStoredQueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
