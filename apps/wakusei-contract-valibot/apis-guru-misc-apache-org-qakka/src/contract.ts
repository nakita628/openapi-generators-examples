import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        queueName: v.string(),
        confirm: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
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
    .input(v.object({ queueName: v.string() }))
    .output(ApiResponseSchema),
  putQueuesQueueNameConfig: oc
    .route({
      method: 'PUT',
      path: '/queues/{queueName}/config',
      tags: ['queues'],
      summary: 'Update Queue configuration.',
      successDescription: 'successful operation',
    })
    .input(v.object({ queueName: v.string() }))
    .output(ApiResponseSchema),
  getQueuesQueueNameDataQueueMessageId: oc
    .route({
      method: 'GET',
      path: '/queues/{queueName}/data/{queueMessageId}',
      tags: ['queues'],
      summary: 'Get data associated with a Queue Message.',
      successDescription: 'successful operation',
    })
    .input(v.object({ queueName: v.string(), queueMessageId: v.string() })),
  getQueuesQueueNameMessages: oc
    .route({
      method: 'GET',
      path: '/queues/{queueName}/messages',
      tags: ['queues'],
      summary: 'Get next Queue Messages from a Queue',
      successDescription: 'successful operation',
    })
    .input(v.object({ queueName: v.string(), count: v.optional(v.optional(v.string(), '1')) }))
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
      v.object({
        queueName: v.string(),
        regions: v.optional(v.string()),
        delay: v.optional(v.string()),
        expiration: v.optional(v.string()),
        contentType: v.string(),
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
    .input(v.object({ queueName: v.string(), queueMessageId: v.string() }))
    .output(ApiResponseSchema),
  getStatus: oc
    .route({
      method: 'GET',
      path: '/status',
      tags: ['status'],
      summary: 'Status of webapp.',
      successDescription: 'successful operation',
    })
    .output(v.object({})),
}
