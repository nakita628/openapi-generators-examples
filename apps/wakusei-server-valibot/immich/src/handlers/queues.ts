import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(QueueResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQueuesName = os
  .route({
    method: 'GET',
    path: '/queues/{name}',
    tags: ['Queues'],
    summary: 'Retrieve a queue',
    description: 'Retrieves a specific queue by its name.',
  })
  .input(v.object({ name: QueueNameSchema }))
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
    v.object({
      name: QueueNameSchema,
      isPaused: v.optional(v.pipe(v.boolean(), v.description('Whether to pause the queue'))),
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
    v.object({
      name: QueueNameSchema,
      status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(QueueJobStatusSchema),
        ),
      ),
    }),
  )
  .output(v.array(QueueJobResponseDtoSchema))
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
    v.object({
      name: QueueNameSchema,
      failed: v.optional(
        v.pipe(v.boolean(), v.description('If true, will also remove failed jobs from the queue.')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
