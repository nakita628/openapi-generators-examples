import { os } from '@orpc/server'
import { CreateModelVersionRequestSchema, CreateModelVersionResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeCreateModelVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.CreateModelVersion',
    description: 'Creates a version of the model using the specified model type and model id. ',
    successDescription: 'Success',
  })
  .input(CreateModelVersionRequestSchema)
  .output(CreateModelVersionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
