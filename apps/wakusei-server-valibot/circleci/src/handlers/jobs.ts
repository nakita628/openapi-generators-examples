import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      'job-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
      v.description('message response'),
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
  .input(
    v.object({
      job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(GetJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
