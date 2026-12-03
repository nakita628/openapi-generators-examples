import { os } from '@orpc/server'
import { PutEventTypeRequestSchema, PutEventTypeResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadePutEventType = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.PutEventType',
    description:
      'Creates or updates an event type. An event is a business activity that is evaluated for fraud risk. With Amazon Fraud Detector, you generate fraud predictions for events. An event type defines the structure for an event sent to Amazon Fraud Detector. This includes the variables sent as part of the event, the entity performing the event (such as a customer), and the labels that classify the event. Example event types include online payment transactions, account registrations, and authentications.',
    successDescription: 'Success',
  })
  .input(PutEventTypeRequestSchema)
  .output(PutEventTypeResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
