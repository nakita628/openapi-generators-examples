import { os } from '@orpc/server'
import * as z from 'zod'
import { RestoreJobListSchema, RestoreJobModelSchema } from '../components'

export const getRestoreJobs = os
  .route({
    method: 'GET',
    path: '/restore-jobs',
    tags: ['Manage Indexes'],
    summary: 'List restore jobs',
    description: 'List all restore jobs for a project.',
    successDescription:
      'This operation returns a list of all the restore jobs that you have previously created.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(10)
        .exactOptional(),
      paginationToken: z.string().exactOptional(),
    }),
  )
  .output(RestoreJobListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRestoreJobsJobId = os
  .route({
    method: 'GET',
    path: '/restore-jobs/{job_id}',
    tags: ['Manage Indexes'],
    summary: 'Describe a restore job',
    description: 'Get a description of a restore job.',
    successDescription: 'Configuration information and deployment status of the restore job.',
  })
  .input(z.object({ job_id: z.string() }))
  .output(RestoreJobModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
