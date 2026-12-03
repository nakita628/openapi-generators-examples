import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'version?': type('string').describe('The version of the Ray Jobs API running on the server.'),
      'ray_version?': type('string').describe('The version of Ray running on the server.'),
      'ray_commit?': type('string').describe('The commit of Ray running on the server.'),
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
  .output(type(JobDetailsSchema).array())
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
  .input(type({ submission_id: type('string') }))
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
  .input(type({ submission_id: type('string') }))
  .output(type({ 'deleted?': type('boolean').describe('Whether the job was deleted.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiJobsSubmissionIdStop = os
  .route({
    method: 'POST',
    path: '/api/jobs/{submission_id}/stop',
    summary: 'Stop Job',
    description: 'Stop a job.\n',
    successDescription: 'Whether the job was stopped.\n',
  })
  .input(type({ submission_id: type('string') }))
  .output(type({ 'stopped?': type('boolean').describe('Whether the job was stopped.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiJobsSubmissionIdLogs = os
  .route({
    method: 'GET',
    path: '/api/jobs/{submission_id}/logs',
    summary: 'Get Job Logs',
    description: 'Get the logs of a job.\n',
    successDescription: 'The logs of the job.\n',
  })
  .input(type({ submission_id: type('string') }))
  .output(type({ 'logs?': type('string').describe('The logs of the job.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiJobsSubmissionIdLogsTail = os
  .route({
    method: 'GET',
    path: '/api/jobs/{submission_id}/logs/tail',
    summary: 'Tail Job Logs',
    description:
      'WebSocket endpoint for tailing the logs of a job\n(Not documented in OpenAPI, see\nhttps://docs.ray.io/en/latest/_modules/ray/dashboard/modules/job/sdk.html#JobSubmissionClient.tail_job_logs\nfor example usage).\n',
  })
  .input(type({ submission_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
