import { os } from '@orpc/server'
import * as z from 'zod'
import { PaginationMetaSchema, QueueCallSchema, QueueSchema } from '../components'

export const getQueuesQueueName = os
  .route({
    method: 'GET',
    path: '/queues/{queue_name}',
    tags: ['Queue Commands'],
    summary: 'Retrieve a call queue',
    description: 'Retrieve an existing call queue',
    successDescription: 'Successful response with details about a queue.',
  })
  .input(z.object({ queue_name: z.string() }))
  .output(z.object({ data: QueueSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQueuesQueueNameCalls = os
  .route({
    method: 'GET',
    path: '/queues/{queue_name}/calls',
    tags: ['Queue Commands'],
    summary: 'Retrieve calls from a queue',
    description: 'Retrieve the list of calls in an existing queue',
    successDescription: 'Successful response with a list of calls in a queue.',
  })
  .input(
    z.object({
      queue_name: z.string(),
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(QueueCallSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQueuesQueueNameCallsCallControlId = os
  .route({
    method: 'GET',
    path: '/queues/{queue_name}/calls/{call_control_id}',
    tags: ['Queue Commands'],
    summary: 'Retrieve a call from a queue',
    description: 'Retrieve an existing call from an existing queue',
    successDescription: 'Successful response with details about a call in a queue.',
  })
  .input(z.object({ queue_name: z.string(), call_control_id: z.string() }))
  .output(z.object({ data: QueueCallSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
