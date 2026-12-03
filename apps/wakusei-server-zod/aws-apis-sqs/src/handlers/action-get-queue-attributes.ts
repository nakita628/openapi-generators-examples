import { os } from '@orpc/server'
import * as z from 'zod'

export const postActionGetQueueAttributes = os
  .route({
    method: 'POST',
    path: '/#Action=GetQueueAttributes',
    description:
      '<p>Gets attributes for the specified queue.</p> <note> <p>To determine whether a queue is <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues.html">FIFO</a>, you can check whether <code>QueueName</code> ends with the <code>.fifo</code> suffix.</p> </note>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('GetQueueAttributes'), Version: z.literal('2012-11-05') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
