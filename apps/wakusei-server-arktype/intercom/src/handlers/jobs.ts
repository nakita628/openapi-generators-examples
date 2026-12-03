import { os } from '@orpc/server'
import { type } from 'arktype'
import { JobsSchema } from '../components'

export const getJobsStatusJobId = os
  .route({
    method: 'GET',
    path: '/jobs/status/{job_id}',
    tags: ['Jobs'],
    summary: 'Retrieve job status',
    description:
      'Retrieve the status of job execution.\n\n`resource_id` and `resource_url` are returned only once `status` is `success`. While the job is `pending` or `failed` both keys are left out of the response rather than returned as `null`.\n\nRequires the `read_jobs` OAuth scope.\n',
    successDescription: 'Job execution status',
  })
  .input(type({ job_id: type('string') }))
  .output(JobsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
