import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      paginationToken: v.optional(v.string()),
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
  .input(v.object({ job_id: v.string() }))
  .output(RestoreJobModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
