import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(240)) }))
  .output(DescribeJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteJobsName = os
  .route({
    method: 'DELETE',
    path: '/jobs/{name}',
    description: 'Deletes the specified DataBrew job.',
    successDescription: 'Success',
  })
  .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(240)) }))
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
    v.object({
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(240)),
      runId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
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
    v.object({
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(240)),
      maxResults: v.optional(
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
      ),
      nextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000))),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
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
    v.object({
      datasetName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      maxResults: v.optional(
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
      ),
      nextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000))),
      projectName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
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
  .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(240)) }))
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
    v.object({
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(240)),
      runId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    }),
  )
  .output(StopJobRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
