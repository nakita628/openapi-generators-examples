import { os } from '@orpc/server'
import { DeleteEventTypeRequestSchema, DeleteEventTypeResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteEventType = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteEventType',
    description:
      '<p>Deletes an event type.</p> <p>You cannot delete an event type that is used in a detector or a model.</p> <p>When you delete an event type, Amazon Fraud Detector permanently deletes that event type and the data is no longer stored in Amazon Fraud Detector.</p>',
    successDescription: 'Success',
  })
  .input(DeleteEventTypeRequestSchema)
  .output(DeleteEventTypeResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
