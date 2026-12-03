import { os } from '@orpc/server'
import * as z from 'zod'
import {
  JobSchema,
  JobStatusSchema,
  PaginatedJobsSchema,
  PollJobsResponseSchema,
} from '../components'

export const getJobs = os
  .route({
    method: 'GET',
    path: '/jobs',
    tags: ['jobs'],
    summary: 'List jobs for the runner',
    description: 'Returns a paginated list of jobs for the runner, optionally filtered by status.',
    successDescription: 'List of jobs for the runner',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .default(1)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1).max(200),
        )
        .default(100)
        .exactOptional(),
      status: JobStatusSchema.exactOptional(),
      offset: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedJobsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsPoll = os
  .route({
    method: 'GET',
    path: '/jobs/poll',
    tags: ['jobs'],
    summary: 'Long poll for jobs',
    description:
      'Long poll endpoint for runners to fetch pending jobs. Returns immediately if jobs are available, otherwise waits up to timeout seconds.',
    successDescription: 'List of jobs for the runner',
  })
  .input(
    z.object({
      timeout: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  )
  .output(PollJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsJobId = os
  .route({
    method: 'GET',
    path: '/jobs/{jobId}',
    tags: ['jobs'],
    summary: 'Get job details',
    successDescription: 'Job details',
  })
  .input(z.object({ jobId: z.string() }))
  .output(JobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobsJobIdStatus = os
  .route({
    method: 'POST',
    path: '/jobs/{jobId}/status',
    tags: ['jobs'],
    summary: 'Update job status',
    successDescription: 'Job status updated successfully',
  })
  .input(
    z.object({
      jobId: z.string(),
      status: JobStatusSchema.meta({
        description: 'The new status of the job',
        examples: ['IN_PROGRESS'],
      }),
      errorMessage: z
        .string()
        .meta({
          description: 'Error message if the job failed',
          examples: ['Failed to create sandbox'],
        })
        .exactOptional(),
      resultMetadata: z
        .string()
        .meta({ description: 'Result metadata for the job' })
        .exactOptional(),
    }),
  )
  .output(JobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
