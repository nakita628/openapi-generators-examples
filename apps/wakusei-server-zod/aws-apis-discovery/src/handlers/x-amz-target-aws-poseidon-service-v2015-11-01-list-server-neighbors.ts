import { os } from '@orpc/server'
import { ListServerNeighborsRequestSchema, ListServerNeighborsResponseSchema } from '../components'

export const postXAmzTargetAWSPoseidonServiceV20151101ListServerNeighbors = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.ListServerNeighbors',
    description:
      'Retrieves a list of servers that are one network hop away from a specified server.',
    successDescription: 'Success',
  })
  .input(ListServerNeighborsRequestSchema)
  .output(ListServerNeighborsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
