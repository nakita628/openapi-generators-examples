import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DescribeJobExecutionResponseSchema,
  DetailsValueSchema,
  GetPendingJobExecutionsResponseSchema,
  StartNextPendingJobExecutionResponseSchema,
  UpdateJobExecutionResponseSchema,
} from '../components'

export const getThingsThingNameJobsJobId = os
  .route({
    method: 'GET',
    path: '/things/{thingName}/jobs/{jobId}',
    description: 'Gets details of a job execution.',
    successDescription: 'Success',
  })
  .input(
    type({
      jobId: type('string').and(/[a-zA-Z0-9_-]+|^\$next/),
      thingName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'includeJobDocument?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'executionNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(DescribeJobExecutionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postThingsThingNameJobsJobId = os
  .route({
    method: 'POST',
    path: '/things/{thingName}/jobs/{jobId}',
    description: 'Updates the status of a job execution.',
    successDescription: 'Success',
  })
  .input(
    type({
      jobId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      thingName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      status: type(
        "'QUEUED' | 'IN_PROGRESS' | 'SUCCEEDED' | 'FAILED' | 'TIMED_OUT' | 'REJECTED' | 'REMOVED' | 'CANCELED'",
      ).describe(
        'The new status for the job execution (IN_PROGRESS, FAILED, SUCCESS, or REJECTED). This must be specified on every update.',
      ),
      'statusDetails?': type({ '[string]': DetailsValueSchema }).describe(
        ' Optional. A collection of name/value pairs that describe the status of the job execution. If not specified, the statusDetails are unchanged.',
      ),
      'stepTimeoutInMinutes?': type('number.integer').describe(
        'Specifies the amount of time this device has to finish execution of this job. If the job execution status is not set to a terminal state before this timer expires, or before the timer is reset (by again calling <code>UpdateJobExecution</code>, setting the status to <code>IN_PROGRESS</code> and specifying a new timeout value in this field) the job execution status will be automatically set to <code>TIMED_OUT</code>. Note that setting or resetting this timeout has no effect on that job execution timeout which may have been specified when the job was created (<code>CreateJob</code> using field <code>timeoutConfig</code>).',
      ),
      'expectedVersion?': type('number.integer').describe(
        'Optional. The expected current version of the job execution. Each time you update the job execution, its version is incremented. If the version of the job execution stored in Jobs does not match, the update is rejected with a VersionMismatch error, and an ErrorResponse that contains the current job execution status data is returned. (This makes it unnecessary to perform a separate DescribeJobExecution request in order to obtain the job execution status data.)',
      ),
      'includeJobExecutionState?': type('boolean').describe(
        'Optional. When included and set to true, the response contains the JobExecutionState data. The default is false.',
      ),
      'includeJobDocument?': type('boolean').describe(
        'Optional. When set to true, the response contains the job document. The default is false.',
      ),
      'executionNumber?': type('number.integer').describe(
        'Optional. A number that identifies a particular job execution on a particular device.',
      ),
    }),
  )
  .output(UpdateJobExecutionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getThingsThingNameJobs = os
  .route({
    method: 'GET',
    path: '/things/{thingName}/jobs',
    description: 'Gets the list of all jobs for a thing that are not in a terminal status.',
    successDescription: 'Success',
  })
  .input(
    type({
      thingName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .output(GetPendingJobExecutionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putThingsThingNameJobsNext = os
  .route({
    method: 'PUT',
    path: '/things/{thingName}/jobs/$next',
    description:
      'Gets and starts the next pending (status IN_PROGRESS or QUEUED) job execution for a thing.',
    successDescription: 'Success',
  })
  .input(
    type({
      thingName: type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'statusDetails?': type({ '[string]': DetailsValueSchema }).describe(
        'A collection of name/value pairs that describe the status of the job execution. If not specified, the statusDetails are unchanged.',
      ),
      'stepTimeoutInMinutes?': type('number.integer').describe(
        'Specifies the amount of time this device has to finish execution of this job. If the job execution status is not set to a terminal state before this timer expires, or before the timer is reset (by calling <code>UpdateJobExecution</code>, setting the status to <code>IN_PROGRESS</code> and specifying a new timeout value in field <code>stepTimeoutInMinutes</code>) the job execution status will be automatically set to <code>TIMED_OUT</code>. Note that setting this timeout has no effect on that job execution timeout which may have been specified when the job was created (<code>CreateJob</code> using field <code>timeoutConfig</code>).',
      ),
    }),
  )
  .output(StartNextPendingJobExecutionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
