import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionListMessageMoveTasks = os
  .route({
    method: 'GET',
    path: '/#Action=ListMessageMoveTasks',
    description:
      '<p>Gets the most recent message movement tasks (up to 10) under a specific source queue.</p> <note> <ul> <li> <p>This action is currently limited to supporting message redrive from <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html">dead-letter queues (DLQs)</a> only. In this context, the source queue is the dead-letter queue (DLQ), while the destination queue can be the original source queue (from which the messages were driven to the dead-letter-queue), or a custom destination queue. </p> </li> <li> <p>Currently, only standard queues are supported.</p> </li> <li> <p>Only one active message movement task is supported per queue at any given time.</p> </li> </ul> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      SourceArn: v.string(),
      MaxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      Action: v.literal('ListMessageMoveTasks'),
      Version: v.literal('2012-11-05'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListMessageMoveTasks = os
  .route({
    method: 'POST',
    path: '/#Action=ListMessageMoveTasks',
    description:
      '<p>Gets the most recent message movement tasks (up to 10) under a specific source queue.</p> <note> <ul> <li> <p>This action is currently limited to supporting message redrive from <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html">dead-letter queues (DLQs)</a> only. In this context, the source queue is the dead-letter queue (DLQ), while the destination queue can be the original source queue (from which the messages were driven to the dead-letter-queue), or a custom destination queue. </p> </li> <li> <p>Currently, only standard queues are supported.</p> </li> <li> <p>Only one active message movement task is supported per queue at any given time.</p> </li> </ul> </note>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('ListMessageMoveTasks'), Version: v.literal('2012-11-05') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
