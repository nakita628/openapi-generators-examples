import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetJobResponseSchema } from '../components'

export const postJobsJobIdCancel = os
  .route({
    method: 'POST',
    path: '/jobs/{job-id}/cancel',
    tags: ['Job'],
    summary: 'Cancel job by job ID',
    description: 'Cancel job with a given job ID.',
    successDescription: 'Job cancelled successfully.',
  })
  .input(type({ 'job-id': type('string.uuid') }))
  .output(
    type({ message: type('string').describe('A human-readable message') }).describe(
      'message response',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsJobId = os
  .route({
    method: 'GET',
    path: '/jobs/{job_id}',
    tags: ['Job'],
    summary: 'Get a job',
    description:
      "**CircleCI Server:** This endpoint is not available on CircleCI Server. To get job details on Server, use `GET /project/{project-slug}/job/{job-number}`.\n\nGets a job's metadata by its unique ID, including its name, job number, type, status, and associated resource IDs.",
    successDescription: 'Job fetched successfully',
  })
  .input(type({ job_id: type('string.uuid') }))
  .output(GetJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
