import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DeleteJobResponseSchema,
  DescribeJobResponseSchema,
  DescribeJobRunResponseSchema,
  ListJobRunsResponseSchema,
  ListJobsResponseSchema,
  StartJobRunResponseSchema,
  StopJobRunResponseSchema,
} from '../components'

export const getJobsName = os
  .route({
    method: 'GET',
    path: '/jobs/{name}',
    description: 'Returns the definition of a specific DataBrew job.',
    successDescription: 'Success',
  })
  .input(
    type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 240 || ctx.mustBe('at most 240 characters')),
    }),
  )
  .output(DescribeJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteJobsName = os
  .route({
    method: 'DELETE',
    path: '/jobs/{name}',
    description: 'Deletes the specified DataBrew job.',
    successDescription: 'Success',
  })
  .input(
    type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 240 || ctx.mustBe('at most 240 characters')),
    }),
  )
  .output(DeleteJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsNameJobRunRunId = os
  .route({
    method: 'GET',
    path: '/jobs/{name}/jobRun/{runId}',
    description: 'Represents one run of a DataBrew job.',
    successDescription: 'Success',
  })
  .input(
    type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 240 || ctx.mustBe('at most 240 characters')),
      runId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(DescribeJobRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsNameJobRuns = os
  .route({
    method: 'GET',
    path: '/jobs/{name}/jobRuns',
    description: 'Lists all of the previous runs of a particular DataBrew job.',
    successDescription: 'Success',
  })
  .input(
    type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 240 || ctx.mustBe('at most 240 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListJobRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobs = os
  .route({
    method: 'GET',
    path: '/jobs',
    description: 'Lists all of the DataBrew jobs that are defined.',
    successDescription: 'Success',
  })
  .input(
    type({
      'datasetName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
      'projectName?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobsNameStartJobRun = os
  .route({
    method: 'POST',
    path: '/jobs/{name}/startJobRun',
    description: 'Runs a DataBrew job.',
    successDescription: 'Success',
  })
  .input(
    type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 240 || ctx.mustBe('at most 240 characters')),
    }),
  )
  .output(StartJobRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobsNameJobRunRunIdStopJobRun = os
  .route({
    method: 'POST',
    path: '/jobs/{name}/jobRun/{runId}/stopJobRun',
    description: 'Stops a particular run of a job.',
    successDescription: 'Success',
  })
  .input(
    type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 240 || ctx.mustBe('at most 240 characters')),
      runId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  )
  .output(StopJobRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
