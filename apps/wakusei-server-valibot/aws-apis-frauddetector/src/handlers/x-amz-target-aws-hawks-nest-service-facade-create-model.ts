import { os } from '@orpc/server'
import { CreateModelRequestSchema, CreateModelResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeCreateModel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.CreateModel',
    description: 'Creates a model using the specified model type.',
    successDescription: 'Success',
  })
  .input(CreateModelRequestSchema)
  .output(CreateModelResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
