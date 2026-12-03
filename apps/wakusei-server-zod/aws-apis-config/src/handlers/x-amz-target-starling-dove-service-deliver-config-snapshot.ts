import { os } from '@orpc/server'
import {
  DeliverConfigSnapshotRequestSchema,
  DeliverConfigSnapshotResponseSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceDeliverConfigSnapshot = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DeliverConfigSnapshot',
    description:
      '<p>Schedules delivery of a configuration snapshot to the Amazon S3 bucket in the specified delivery channel. After the delivery has started, Config sends the following notifications using an Amazon SNS topic that you have specified.</p> <ul> <li> <p>Notification of the start of the delivery.</p> </li> <li> <p>Notification of the completion of the delivery, if the delivery was successfully completed.</p> </li> <li> <p>Notification of delivery failure, if the delivery failed.</p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(DeliverConfigSnapshotRequestSchema)
  .output(DeliverConfigSnapshotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
