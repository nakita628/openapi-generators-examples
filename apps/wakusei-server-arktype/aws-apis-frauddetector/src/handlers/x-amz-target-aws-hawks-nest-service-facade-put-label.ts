import { os } from '@orpc/server'
import { PutLabelRequestSchema, PutLabelResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadePutLabel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.PutLabel',
    description:
      'Creates or updates label. A label classifies an event as fraudulent or legitimate. Labels are associated with event types and used to train supervised machine learning models in Amazon Fraud Detector. ',
    successDescription: 'Success',
  })
  .input(PutLabelRequestSchema)
  .output(PutLabelResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
