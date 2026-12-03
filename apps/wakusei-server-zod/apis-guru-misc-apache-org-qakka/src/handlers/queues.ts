import { os } from '@orpc/server'
import * as z from 'zod'
import { ApiResponseSchema } from '../components'

export const getQueues = os
  .route({
    method: 'GET',
    path: '/queues',
    tags: ['queues'],
    summary: 'Get list of all Queues.',
    successDescription: 'successful operation',
  })
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQueues = os
  .route({
    method: 'POST',
    path: '/queues',
    tags: ['queues'],
    summary: 'Create new queue.',
    successDescription: 'successful operation',
  })
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteQueuesQueueName = os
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
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQueuesQueueNameConfig = os
  .route({
    method: 'GET',
    path: '/queues/{queueName}/config',
    tags: ['queues'],
    summary: 'Get Queue config.',
    successDescription: 'successful operation',
  })
  .input(z.object({ queueName: z.string() }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putQueuesQueueNameConfig = os
  .route({
    method: 'PUT',
    path: '/queues/{queueName}/config',
    tags: ['queues'],
    summary: 'Update Queue configuration.',
    successDescription: 'successful operation',
  })
  .input(z.object({ queueName: z.string() }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQueuesQueueNameDataQueueMessageId = os
  .route({
    method: 'GET',
    path: '/queues/{queueName}/data/{queueMessageId}',
    tags: ['queues'],
    summary: 'Get data associated with a Queue Message.',
    successDescription: 'successful operation',
  })
  .input(z.object({ queueName: z.string(), queueMessageId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQueuesQueueNameMessages = os
  .route({
    method: 'GET',
    path: '/queues/{queueName}/messages',
    tags: ['queues'],
    summary: 'Get next Queue Messages from a Queue',
    successDescription: 'successful operation',
  })
  .input(z.object({ queueName: z.string(), count: z.string().default('1').exactOptional() }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQueuesQueueNameMessages = os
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
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteQueuesQueueNameMessagesQueueMessageId = os
  .route({
    method: 'DELETE',
    path: '/queues/{queueName}/messages/{queueMessageId}',
    tags: ['queues'],
    summary: 'Acknowledge that Queue Message has been processed.',
    successDescription: 'successful operation',
  })
  .input(z.object({ queueName: z.string(), queueMessageId: z.string() }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
