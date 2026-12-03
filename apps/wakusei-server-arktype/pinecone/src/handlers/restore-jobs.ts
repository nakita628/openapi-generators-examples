import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'paginationToken?': type('string'),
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
  .input(type({ job_id: type('string') }))
  .output(RestoreJobModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
