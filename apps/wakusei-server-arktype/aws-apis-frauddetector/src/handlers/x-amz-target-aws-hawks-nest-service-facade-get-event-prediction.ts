import { os } from '@orpc/server'
import { GetEventPredictionRequestSchema, GetEventPredictionResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeGetEventPrediction = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetEventPrediction',
    description:
      'Evaluates an event against a detector version. If a version ID is not provided, the detector’s (<code>ACTIVE</code>) version is used.',
    successDescription: 'Success',
  })
  .input(GetEventPredictionRequestSchema)
  .output(GetEventPredictionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
