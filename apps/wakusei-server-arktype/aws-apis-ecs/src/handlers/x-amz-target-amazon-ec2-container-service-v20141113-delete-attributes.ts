import { os } from '@orpc/server'
import { DeleteAttributesRequestSchema, DeleteAttributesResponseSchema } from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteAttributes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DeleteAttributes',
    description: 'Deletes one or more custom attributes from an Amazon ECS resource.',
    successDescription: 'Success',
  })
  .input(DeleteAttributesRequestSchema)
  .output(DeleteAttributesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
