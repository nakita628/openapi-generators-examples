import { os } from '@orpc/server'
import * as v from 'valibot'

export const postActionGetQueueAttributes = os
  .route({
    method: 'POST',
    path: '/#Action=GetQueueAttributes',
    description:
      '<p>Gets attributes for the specified queue.</p> <note> <p>To determine whether a queue is <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues.html">FIFO</a>, you can check whether <code>QueueName</code> ends with the <code>.fifo</code> suffix.</p> </note>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('GetQueueAttributes'), Version: v.literal('2012-11-05') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
