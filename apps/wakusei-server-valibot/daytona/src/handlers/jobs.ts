import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      status: v.optional(JobStatusSchema),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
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
    v.object({
      timeout: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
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
  .input(v.object({ jobId: v.string() }))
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
    v.object({
      jobId: v.string(),
      status: v.pipe(
        JobStatusSchema,
        v.description('The new status of the job'),
        v.metadata({ examples: ['IN_PROGRESS'] }),
      ),
      errorMessage: v.optional(
        v.pipe(
          v.string(),
          v.description('Error message if the job failed'),
          v.metadata({ examples: ['Failed to create sandbox'] }),
        ),
      ),
      resultMetadata: v.optional(v.pipe(v.string(), v.description('Result metadata for the job'))),
    }),
  )
  .output(JobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
