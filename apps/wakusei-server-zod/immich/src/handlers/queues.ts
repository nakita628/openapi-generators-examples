import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(QueueResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQueuesName = os
  .route({
    method: 'GET',
    path: '/queues/{name}',
    tags: ['Queues'],
    summary: 'Retrieve a queue',
    description: 'Retrieves a specific queue by its name.',
  })
  .input(z.object({ name: QueueNameSchema }))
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
    z.object({
      name: QueueNameSchema,
      isPaused: z.boolean().meta({ description: 'Whether to pause the queue' }).exactOptional(),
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
    z.object({
      name: QueueNameSchema,
      status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(QueueJobStatusSchema),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(QueueJobResponseDtoSchema))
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
    z.object({
      name: QueueNameSchema,
      failed: z
        .boolean()
        .meta({ description: 'If true, will also remove failed jobs from the queue.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
