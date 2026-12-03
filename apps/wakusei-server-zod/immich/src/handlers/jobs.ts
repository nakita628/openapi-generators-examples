import { os } from '@orpc/server'
import * as z from 'zod'
import {
  JobCreateDtoSchema,
  QueueCommandSchema,
  QueueNameSchema,
  QueueResponseLegacyDtoSchema,
  QueuesResponseLegacyDtoSchema,
} from '../components'

export const getJobs = os
  .route({
    method: 'GET',
    path: '/jobs',
    tags: ['Jobs', 'Deprecated'],
    summary: 'Retrieve queue counts and status',
    description: 'Retrieve the counts of the current queue, as well as the current status.',
    deprecated: true,
  })
  .output(QueuesResponseLegacyDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobs = os
  .route({
    method: 'POST',
    path: '/jobs',
    tags: ['Jobs'],
    summary: 'Create a manual job',
    description:
      'Run a specific job. Most jobs are queued automatically, but this endpoint allows for manual creation of a handful of jobs, including various cleanup tasks, as well as creating a new database backup.',
    successStatus: 204,
  })
  .input(JobCreateDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putJobsName = os
  .route({
    method: 'PUT',
    path: '/jobs/{name}',
    tags: ['Jobs', 'Deprecated'],
    summary: 'Run jobs',
    description:
      'Queue all assets for a specific job type. Defaults to only queueing assets that have not yet been processed, but the force command can be used to re-process all assets.',
    deprecated: true,
  })
  .input(
    z.object({
      name: QueueNameSchema,
      command: QueueCommandSchema,
      force: z
        .boolean()
        .meta({ description: 'Force the command execution (if applicable)' })
        .exactOptional(),
    }),
  )
  .output(QueueResponseLegacyDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
