import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1 & number <= 200'),
      'status?': JobStatusSchema,
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      'timeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
  .input(type({ jobId: type('string') }))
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
    type({
      jobId: type('string'),
      status: JobStatusSchema.describe('The new status of the job'),
      'errorMessage?': type('string').describe('Error message if the job failed'),
      'resultMetadata?': type('string').describe('Result metadata for the job'),
    }),
  )
  .output(JobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
