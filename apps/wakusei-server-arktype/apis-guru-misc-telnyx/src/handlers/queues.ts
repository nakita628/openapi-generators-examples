import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ queue_name: type('string') }))
  .output(type({ 'data?': QueueSchema }))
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
    type({
      queue_name: type('string'),
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(type({ 'data?': type(QueueCallSchema).array(), 'meta?': PaginationMetaSchema }))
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
  .input(type({ queue_name: type('string'), call_control_id: type('string') }))
  .output(type({ 'data?': QueueCallSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
