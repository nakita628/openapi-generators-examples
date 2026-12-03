import { os } from '@orpc/server'
import { UpdateModelVersionRequestSchema, UpdateModelVersionResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeUpdateModelVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateModelVersion',
    description:
      'Updates a model version. Updating a model version retrains an existing model version using updated training data and produces a new minor version of the model. You can update the training data set location and data access role attributes using this action. This action creates and trains a new minor version of the model, for example version 1.01, 1.02, 1.03.',
    successDescription: 'Success',
  })
  .input(UpdateModelVersionRequestSchema)
  .output(UpdateModelVersionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
