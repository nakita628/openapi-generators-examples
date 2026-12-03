import { os } from '@orpc/server'
import { DeleteEventRequestSchema, DeleteEventResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteEvent = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteEvent',
    description:
      '<p>Deletes the specified event.</p> <p>When you delete an event, Amazon Fraud Detector permanently deletes that event and the event data is no longer stored in Amazon Fraud Detector.</p>',
    successDescription: 'Success',
  })
  .input(DeleteEventRequestSchema)
  .output(DeleteEventResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
