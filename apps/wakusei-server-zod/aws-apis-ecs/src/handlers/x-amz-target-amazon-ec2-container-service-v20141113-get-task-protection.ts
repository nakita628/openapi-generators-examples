import { os } from '@orpc/server'
import { GetTaskProtectionRequestSchema, GetTaskProtectionResponseSchema } from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113GetTaskProtection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.GetTaskProtection',
    description: 'Retrieves the protection status of tasks in an Amazon ECS service.',
    successDescription: 'Success',
  })
  .input(GetTaskProtectionRequestSchema)
  .output(GetTaskProtectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
