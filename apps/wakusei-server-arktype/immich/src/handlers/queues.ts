import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  QueueJobResponseDtoSchema,
  QueueJobStatusSchema,
  QueueNameSchema,
  QueueResponseDtoSchema,
} from '../components'

export const getQueues = os
  .route({
    method: 'GET',
    path: '/queues',
    tags: ['Queues'],
    summary: 'List all queues',
    description: 'Retrieves a list of queues.',
  })
  .output(type(QueueResponseDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQueuesName = os
  .route({
    method: 'GET',
    path: '/queues/{name}',
    tags: ['Queues'],
    summary: 'Retrieve a queue',
    description: 'Retrieves a specific queue by its name.',
  })
  .input(type({ name: QueueNameSchema }))
  .output(QueueResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putQueuesName = os
  .route({
    method: 'PUT',
    path: '/queues/{name}',
    tags: ['Queues'],
    summary: 'Update a queue',
    description: 'Change the paused status of a specific queue.',
  })
  .input(
    type({
      name: QueueNameSchema,
      'isPaused?': type('boolean').describe('Whether to pause the queue'),
    }),
  )
  .output(QueueResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQueuesNameJobs = os
  .route({
    method: 'GET',
    path: '/queues/{name}/jobs',
    tags: ['Queues'],
    summary: 'Retrieve queue jobs',
    description: 'Retrieves a list of queue jobs from the specified queue.',
  })
  .input(
    type({
      name: QueueNameSchema,
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(QueueJobStatusSchema).array(),
      ),
    }),
  )
  .output(type(QueueJobResponseDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteQueuesNameJobs = os
  .route({
    method: 'DELETE',
    path: '/queues/{name}/jobs',
    tags: ['Queues'],
    summary: 'Empty a queue',
    description: 'Removes all jobs from the specified queue.',
    successStatus: 204,
  })
  .input(
    type({
      name: QueueNameSchema,
      'failed?': type('boolean').describe('If true, will also remove failed jobs from the queue.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
