import { os } from '@orpc/server'
import { GetEventRequestSchema, GetEventResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeGetEvent = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetEvent',
    description:
      'Retrieves details of events stored with Amazon Fraud Detector. This action does not retrieve prediction results.',
    successDescription: 'Success',
  })
  .input(GetEventRequestSchema)
  .output(GetEventResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
