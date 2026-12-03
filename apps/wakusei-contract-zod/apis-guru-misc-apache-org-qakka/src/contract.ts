import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ApiResponseSchema } from './components'

export const contract = {
  getQueues: oc
    .route({
      method: 'GET',
      path: '/queues',
      tags: ['queues'],
      summary: 'Get list of all Queues.',
      successDescription: 'successful operation',
    })
    .output(ApiResponseSchema),
  postQueues: oc
    .route({
      method: 'POST',
      path: '/queues',
      tags: ['queues'],
      summary: 'Create new queue.',
      successDescription: 'successful operation',
    })
    .output(ApiResponseSchema),
  deleteQueuesQueueName: oc
    .route({
      method: 'DELETE',
      path: '/queues/{queueName}',
      tags: ['queues'],
      summary: 'Delete Queue.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({ queueName: z.string(), confirm: z.stringbool().default(false).exactOptional() }),
    )
    .output(ApiResponseSchema),
  getQueuesQueueNameConfig: oc
    .route({
      method: 'GET',
      path: '/queues/{queueName}/config',
      tags: ['queues'],
      summary: 'Get Queue config.',
      successDescription: 'successful operation',
    })
    .input(z.object({ queueName: z.string() }))
    .output(ApiResponseSchema),
  putQueuesQueueNameConfig: oc
    .route({
      method: 'PUT',
      path: '/queues/{queueName}/config',
      tags: ['queues'],
      summary: 'Update Queue configuration.',
      successDescription: 'successful operation',
    })
    .input(z.object({ queueName: z.string() }))
    .output(ApiResponseSchema),
  getQueuesQueueNameDataQueueMessageId: oc
    .route({
      method: 'GET',
      path: '/queues/{queueName}/data/{queueMessageId}',
      tags: ['queues'],
      summary: 'Get data associated with a Queue Message.',
      successDescription: 'successful operation',
    })
    .input(z.object({ queueName: z.string(), queueMessageId: z.string() })),
  getQueuesQueueNameMessages: oc
    .route({
      method: 'GET',
      path: '/queues/{queueName}/messages',
      tags: ['queues'],
      summary: 'Get next Queue Messages from a Queue',
      successDescription: 'successful operation',
    })
    .input(z.object({ queueName: z.string(), count: z.string().default('1').exactOptional() }))
    .output(ApiResponseSchema),
  postQueuesQueueNameMessages: oc
    .route({
      method: 'POST',
      path: '/queues/{queueName}/messages',
      tags: ['queues'],
      summary: 'Send Queue Message with a binary data (blob) payload.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        queueName: z.string(),
        regions: z.string().exactOptional(),
        delay: z.string().exactOptional(),
        expiration: z.string().exactOptional(),
        contentType: z.string(),
      }),
    )
    .output(ApiResponseSchema),
  deleteQueuesQueueNameMessagesQueueMessageId: oc
    .route({
      method: 'DELETE',
      path: '/queues/{queueName}/messages/{queueMessageId}',
      tags: ['queues'],
      summary: 'Acknowledge that Queue Message has been processed.',
      successDescription: 'successful operation',
    })
    .input(z.object({ queueName: z.string(), queueMessageId: z.string() }))
    .output(ApiResponseSchema),
  getStatus: oc
    .route({
      method: 'GET',
      path: '/status',
      tags: ['status'],
      summary: 'Status of webapp.',
      successDescription: 'successful operation',
    })
    .output(z.object({})),
}
