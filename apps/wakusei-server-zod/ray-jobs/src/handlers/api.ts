import { os } from '@orpc/server'
import * as z from 'zod'
import { JobDetailsSchema, JobSubmitRequestSchema, JobSubmitResponseSchema } from '../components'

export const getApiVersion = os
  .route({
    method: 'GET',
    path: '/api/version',
    summary: 'Get Version',
    description: 'Get the Ray Jobs API version and the Ray version running on the cluster.\n',
    successDescription: 'The Ray Jobs API version and the Ray version running on the cluster.\n',
  })
  .output(
    z.object({
      version: z
        .string()
        .meta({ description: 'The version of the Ray Jobs API running on the server.' })
        .exactOptional(),
      ray_version: z
        .string()
        .meta({ description: 'The version of Ray running on the server.' })
        .exactOptional(),
      ray_commit: z
        .string()
        .meta({ description: 'The commit of Ray running on the server.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiJobs = os
  .route({
    method: 'GET',
    path: '/api/jobs',
    summary: 'List Jobs',
    description: 'List all submitted jobs in the cluster and their details.\n',
    successDescription: 'The details of the jobs.\n',
  })
  .output(z.array(JobDetailsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiJobs = os
  .route({
    method: 'POST',
    path: '/api/jobs',
    summary: 'Submit Job',
    description: 'Submit a job to the cluster.\n',
    successDescription: 'The ID of the submitted job.\n',
  })
  .input(JobSubmitRequestSchema)
  .output(JobSubmitResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiJobsSubmissionId = os
  .route({
    method: 'GET',
    path: '/api/jobs/{submission_id}',
    summary: 'Get Job Details',
    description: 'Get the status and details of a job.\n',
    successDescription: 'The details of the job.\n',
  })
  .input(z.object({ submission_id: z.string() }))
  .output(JobDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiJobsSubmissionId = os
  .route({
    method: 'DELETE',
    path: '/api/jobs/{submission_id}',
    summary: 'Delete Job',
    description: 'Delete a job that is already in a terminal state.\n',
    successDescription: 'Whether the job was deleted.\n',
  })
  .input(z.object({ submission_id: z.string() }))
  .output(
    z.object({
      deleted: z.boolean().meta({ description: 'Whether the job was deleted.' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiJobsSubmissionIdStop = os
  .route({
    method: 'POST',
    path: '/api/jobs/{submission_id}/stop',
    summary: 'Stop Job',
    description: 'Stop a job.\n',
    successDescription: 'Whether the job was stopped.\n',
  })
  .input(z.object({ submission_id: z.string() }))
  .output(
    z.object({
      stopped: z.boolean().meta({ description: 'Whether the job was stopped.' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiJobsSubmissionIdLogs = os
  .route({
    method: 'GET',
    path: '/api/jobs/{submission_id}/logs',
    summary: 'Get Job Logs',
    description: 'Get the logs of a job.\n',
    successDescription: 'The logs of the job.\n',
  })
  .input(z.object({ submission_id: z.string() }))
  .output(
    z.object({ logs: z.string().meta({ description: 'The logs of the job.' }).exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiJobsSubmissionIdLogsTail = os
  .route({
    method: 'GET',
    path: '/api/jobs/{submission_id}/logs/tail',
    summary: 'Tail Job Logs',
    description:
      'WebSocket endpoint for tailing the logs of a job\n(Not documented in OpenAPI, see\nhttps://docs.ray.io/en/latest/_modules/ray/dashboard/modules/job/sdk.html#JobSubmissionClient.tail_job_logs\nfor example usage).\n',
  })
  .input(z.object({ submission_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
