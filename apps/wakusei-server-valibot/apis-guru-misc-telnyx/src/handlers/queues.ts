import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ queue_name: v.string() }))
  .output(v.partial(v.object({ data: QueueSchema })))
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
    v.object({
      queue_name: v.string(),
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(QueueCallSchema), meta: PaginationMetaSchema })))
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
  .input(v.object({ queue_name: v.string(), call_control_id: v.string() }))
  .output(v.partial(v.object({ data: QueueCallSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
