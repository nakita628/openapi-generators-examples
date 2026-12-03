import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionCancelMessageMoveTask = os
  .route({
    method: 'GET',
    path: '/#Action=CancelMessageMoveTask',
    description:
      '<p>Cancels a specified message movement task. A message movement can only be cancelled when the current status is RUNNING. Cancelling a message movement task does not revert the messages that have already been moved. It can only stop the messages that have not been moved yet.</p> <note> <ul> <li> <p>This action is currently limited to supporting message redrive from <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html">dead-letter queues (DLQs)</a> only. In this context, the source queue is the dead-letter queue (DLQ), while the destination queue can be the original source queue (from which the messages were driven to the dead-letter-queue), or a custom destination queue. </p> </li> <li> <p>Currently, only standard queues are supported.</p> </li> <li> <p>Only one active message movement task is supported per queue at any given time.</p> </li> </ul> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TaskHandle: v.string(),
      Action: v.literal('CancelMessageMoveTask'),
      Version: v.literal('2012-11-05'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCancelMessageMoveTask = os
  .route({
    method: 'POST',
    path: '/#Action=CancelMessageMoveTask',
    description:
      '<p>Cancels a specified message movement task. A message movement can only be cancelled when the current status is RUNNING. Cancelling a message movement task does not revert the messages that have already been moved. It can only stop the messages that have not been moved yet.</p> <note> <ul> <li> <p>This action is currently limited to supporting message redrive from <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html">dead-letter queues (DLQs)</a> only. In this context, the source queue is the dead-letter queue (DLQ), while the destination queue can be the original source queue (from which the messages were driven to the dead-letter-queue), or a custom destination queue. </p> </li> <li> <p>Currently, only standard queues are supported.</p> </li> <li> <p>Only one active message movement task is supported per queue at any given time.</p> </li> </ul> </note>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('CancelMessageMoveTask'), Version: v.literal('2012-11-05') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
