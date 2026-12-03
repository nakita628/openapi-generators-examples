import { os } from '@orpc/server'
import { ListTagsForResourceRequestSchema, ListTagsForResourceResponseSchema } from '../components'

export const postXAmzTargetHealthLakeListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=HealthLake.ListTagsForResource',
    description: ' Returns a list of all existing tags associated with a Data Store. ',
    successDescription: 'Success',
  })
  .input(ListTagsForResourceRequestSchema)
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
