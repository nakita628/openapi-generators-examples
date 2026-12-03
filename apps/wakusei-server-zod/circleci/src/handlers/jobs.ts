import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ 'job-id': z.uuid() }))
  .output(
    z
      .object({ message: z.string().meta({ description: 'A human-readable message' }) })
      .meta({ description: 'message response' }),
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
  .input(z.object({ job_id: z.uuid() }))
  .output(GetJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
