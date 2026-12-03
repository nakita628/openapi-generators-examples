import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ name: z.string().min(1).max(240) }))
  .output(DescribeJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteJobsName = os
  .route({
    method: 'DELETE',
    path: '/jobs/{name}',
    description: 'Deletes the specified DataBrew job.',
    successDescription: 'Success',
  })
  .input(z.object({ name: z.string().min(1).max(240) }))
  .output(DeleteJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsNameJobRunRunId = os
  .route({
    method: 'GET',
    path: '/jobs/{name}/jobRun/{runId}',
    description: 'Represents one run of a DataBrew job.',
    successDescription: 'Success',
  })
  .input(z.object({ name: z.string().min(1).max(240), runId: z.string().min(1).max(255) }))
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
    z.object({
      name: z.string().min(1).max(240),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().min(1).max(2000).exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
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
    z.object({
      datasetName: z.string().min(1).max(255).exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().min(1).max(2000).exactOptional(),
      projectName: z.string().min(1).max(255).exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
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
  .input(z.object({ name: z.string().min(1).max(240) }))
  .output(StartJobRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobsNameJobRunRunIdStopJobRun = os
  .route({
    method: 'POST',
    path: '/jobs/{name}/jobRun/{runId}/stopJobRun',
    description: 'Stops a particular run of a job.',
    successDescription: 'Success',
  })
  .input(z.object({ name: z.string().min(1).max(240), runId: z.string().min(1).max(255) }))
  .output(StopJobRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
