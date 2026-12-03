import { os } from '@orpc/server'
import {
  GetDeleteEventsByEventTypeStatusRequestSchema,
  GetDeleteEventsByEventTypeStatusResultSchema,
} from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeGetDeleteEventsByEventTypeStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetDeleteEventsByEventTypeStatus',
    description: 'Retrieves the status of a <code>DeleteEventsByEventType</code> action.',
    successDescription: 'Success',
  })
  .input(GetDeleteEventsByEventTypeStatusRequestSchema)
  .output(GetDeleteEventsByEventTypeStatusResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
