import { os } from '@orpc/server'
import { PutExternalModelRequestSchema, PutExternalModelResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadePutExternalModel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.PutExternalModel',
    description:
      'Creates or updates an Amazon SageMaker model endpoint. You can also use this action to update the configuration of the model endpoint, including the IAM role and/or the mapped variables. ',
    successDescription: 'Success',
  })
  .input(PutExternalModelRequestSchema)
  .output(PutExternalModelResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
