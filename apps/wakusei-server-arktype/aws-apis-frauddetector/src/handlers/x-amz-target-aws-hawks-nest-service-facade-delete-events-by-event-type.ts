import { os } from '@orpc/server'
import {
  DeleteEventsByEventTypeRequestSchema,
  DeleteEventsByEventTypeResultSchema,
} from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeDeleteEventsByEventType = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteEventsByEventType',
    description: 'Deletes all events of a particular event type.',
    successDescription: 'Success',
  })
  .input(DeleteEventsByEventTypeRequestSchema)
  .output(DeleteEventsByEventTypeResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
