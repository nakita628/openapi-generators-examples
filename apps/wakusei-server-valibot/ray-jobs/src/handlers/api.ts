import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        version: v.pipe(
          v.string(),
          v.description('The version of the Ray Jobs API running on the server.'),
        ),
        ray_version: v.pipe(v.string(), v.description('The version of Ray running on the server.')),
        ray_commit: v.pipe(v.string(), v.description('The commit of Ray running on the server.')),
      }),
    ),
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
  .output(v.array(JobDetailsSchema))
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
  .input(v.object({ submission_id: v.string() }))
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
  .input(v.object({ submission_id: v.string() }))
  .output(
    v.partial(
      v.object({ deleted: v.pipe(v.boolean(), v.description('Whether the job was deleted.')) }),
    ),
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
  .input(v.object({ submission_id: v.string() }))
  .output(
    v.partial(
      v.object({ stopped: v.pipe(v.boolean(), v.description('Whether the job was stopped.')) }),
    ),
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
  .input(v.object({ submission_id: v.string() }))
  .output(v.partial(v.object({ logs: v.pipe(v.string(), v.description('The logs of the job.')) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiJobsSubmissionIdLogsTail = os
  .route({
    method: 'GET',
    path: '/api/jobs/{submission_id}/logs/tail',
    summary: 'Tail Job Logs',
    description:
      'WebSocket endpoint for tailing the logs of a job\n(Not documented in OpenAPI, see\nhttps://docs.ray.io/en/latest/_modules/ray/dashboard/modules/job/sdk.html#JobSubmissionClient.tail_job_logs\nfor example usage).\n',
  })
  .input(v.object({ submission_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
