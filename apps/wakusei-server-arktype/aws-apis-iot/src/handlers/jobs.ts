import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AbortCriteriaListSchema,
  AssociateTargetsWithJobResponseSchema,
  CancelJobResponseSchema,
  CreateJobResponseSchema,
  DescribeJobResponseSchema,
  ExpiresInSecSchema,
  ExponentialRolloutRateSchema,
  GetJobDocumentResponseSchema,
  InProgressTimeoutInMinutesSchema,
  JobEndBehaviorSchema,
  ListJobExecutionsForJobResponseSchema,
  ListJobsResponseSchema,
  MaintenanceWindowsSchema,
  MaxJobExecutionsPerMinSchema,
  ParameterValueSchema,
  RetryCriteriaListSchema,
  RoleArnSchema,
  StringDateTimeSchema,
  TagSchema,
  TargetArnSchema,
} from '../components'

export const postJobsJobIdTargets = os
  .route({
    method: 'POST',
    path: '/jobs/{jobId}/targets',
    description:
      '<p>Associates a group with a continuous job. The following criteria must be met: </p> <ul> <li> <p>The job must have been created with the <code>targetSelection</code> field set to "CONTINUOUS".</p> </li> <li> <p>The job status must currently be "IN_PROGRESS".</p> </li> <li> <p>The total number of targets associated with a job must not exceed 100.</p> </li> </ul> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">AssociateTargetsWithJob</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      jobId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'namespaceId?': type('string').and(/[a-zA-Z0-9_-]+/),
      targets: type(type(TargetArnSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('A list of thing group ARNs that define the targets of the job.'),
      'comment?': type('string')
        .and(/[^\p{C}]+/u)
        .narrow((data, ctx) => [...data].length <= 2028 || ctx.mustBe('at most 2028 characters'))
        .describe(
          'An optional comment string describing why the job was associated with the targets.',
        ),
    }),
  )
  .output(AssociateTargetsWithJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putJobsJobIdCancel = os
  .route({
    method: 'PUT',
    path: '/jobs/{jobId}/cancel',
    description:
      '<p>Cancels a job.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CancelJob</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      jobId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'reasonCode?': type('string')
        .and(/[\p{Upper}\p{Digit}_]+/u)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('(Optional)A reason code string that explains why the job was canceled.'),
      'comment?': type('string')
        .and(/[^\p{C}]+/u)
        .narrow((data, ctx) => [...data].length <= 2028 || ctx.mustBe('at most 2028 characters'))
        .describe('An optional comment string describing why the job was canceled.'),
    }),
  )
  .output(CancelJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsJobId = os
  .route({
    method: 'GET',
    path: '/jobs/{jobId}',
    description:
      '<p>Describes a job.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeJob</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      jobId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    }),
  )
  .output(DescribeJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putJobsJobId = os
  .route({
    method: 'PUT',
    path: '/jobs/{jobId}',
    description:
      '<p>Creates a job.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateJob</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      jobId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      targets: type(type(TargetArnSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('A list of things and thing groups to which the job should be sent.'),
      'documentSource?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1350 || ctx.mustBe('at most 1350 characters'))
        .describe(
          "<p>An S3 link to the job document. Required if you don't specify a value for <code>document</code>.</p> <note> <p>If the job document resides in an S3 bucket, you must use a placeholder link when specifying the document.</p> <p>The placeholder link is of the following form:</p> <p> <code>${aws:iot:s3-presigned-url:https://s3.amazonaws.com/<i>bucket</i>/<i>key</i>}</code> </p> <p>where <i>bucket</i> is your bucket name and <i>key</i> is the object in the bucket to which you are linking.</p> </note>",
        ),
      'document?': type('string')
        .narrow((data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'))
        .describe(
          "The job document. Required if you don't specify a value for <code>documentSource</code>.",
        ),
      'description?': type('string')
        .and(/[^\p{C}]+/u)
        .narrow((data, ctx) => [...data].length <= 2028 || ctx.mustBe('at most 2028 characters'))
        .describe('A short text description of the job.'),
      'presignedUrlConfig?': type({
        'roleArn?': type(RoleArnSchema).and(
          type('unknown').describe(
            '<p>The ARN of an IAM role that grants grants permission to download files from the S3 bucket where the job data/updates are stored. The role must also grant permission for IoT to download the files.</p> <important> <p>For information about addressing the confused deputy problem, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/cross-service-confused-deputy-prevention.html">cross-service confused deputy prevention</a> in the <i>Amazon Web Services IoT Core developer guide</i>.</p> </important>',
          ),
        ),
        'expiresInSec?': type(ExpiresInSecSchema).and(
          type('unknown').describe(
            'How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value is 3600 seconds. Pre-signed URLs are generated when Jobs receives an MQTT request for the job document.',
          ),
        ),
      }).describe('Configuration for pre-signed S3 URLs.'),
      'targetSelection?': type("'CONTINUOUS' | 'SNAPSHOT'").describe(
        '<p>Specifies whether the job will continue to run (CONTINUOUS), or will be complete after all those things specified as targets have completed the job (SNAPSHOT). If continuous, the job may also be run on a thing when a change is detected in a target. For example, a job will run on a thing when the thing is added to a target group, even after the job was completed by all things originally in the group.</p> <note> <p>We recommend that you use continuous jobs instead of snapshot jobs for dynamic thing group targets. By using continuous jobs, devices that join the group receive the job execution even after the job has been created.</p> </note>',
      ),
      'jobExecutionsRolloutConfig?': type({
        'maximumPerMinute?': type(MaxJobExecutionsPerMinSchema).and(
          type('unknown').describe(
            'The maximum number of things that will be notified of a pending job, per minute. This parameter allows you to create a staged rollout.',
          ),
        ),
        'exponentialRate?': type(ExponentialRolloutRateSchema).and(
          type('unknown').describe(
            'The rate of increase for a job rollout. This parameter allows you to define an exponential rate for a job rollout.',
          ),
        ),
      }).describe('Allows you to create a staged rollout of a job.'),
      'abortConfig?': type({
        'criteriaList?': type(AbortCriteriaListSchema).and(
          type('unknown').describe(
            'The list of criteria that determine when and how to abort the job.',
          ),
        ),
      }).describe('The criteria that determine when and how a job abort takes place.'),
      'timeoutConfig?': type({
        'inProgressTimeoutInMinutes?': type(InProgressTimeoutInMinutesSchema).and(
          type('unknown').describe(
            "Specifies the amount of time, in minutes, this device has to finish execution of this job. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The in progress timer can't be updated and will apply to all job executions for the job. Whenever a job execution remains in the IN_PROGRESS status for longer than this interval, the job execution will fail and switch to the terminal <code>TIMED_OUT</code> status.",
          ),
        ),
      }).describe(
        'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
      ),
      'tags?': type(TagSchema).array().describe('Metadata which can be used to manage the job.'),
      'namespaceId?': type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .describe(
          '<p>The namespace used to indicate that a job is a customer-managed job.</p> <p>When you specify a value for this parameter, Amazon Web Services IoT Core sends jobs notifications to MQTT topics that contain the value in the following format.</p> <p> <code>$aws/things/<i>THING_NAME</i>/jobs/<i>JOB_ID</i>/notify-namespace-<i>NAMESPACE_ID</i>/</code> </p> <note> <p>The <code>namespaceId</code> feature is in public preview.</p> </note>',
        ),
      'jobTemplateArn?': type('string')
        .and(/^arn:[!-~]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
        .describe('The ARN of the job template used to create the job.'),
      'jobExecutionsRetryConfig?': type({
        'criteriaList?': type(RetryCriteriaListSchema).and(
          type('unknown').describe(
            'The list of criteria that determines how many retries are allowed for each failure type for a job.',
          ),
        ),
      }).describe(
        'The configuration that determines how many retries are allowed for each failure type for a job.',
      ),
      'documentParameters?': type({ '[string]': ParameterValueSchema }).describe(
        "<p>Parameters of an Amazon Web Services managed template that you can specify to create the job document.</p> <note> <p> <code>documentParameters</code> can only be used when creating jobs from Amazon Web Services managed templates. This parameter can't be used with custom job templates or to create jobs from them.</p> </note>",
      ),
      'schedulingConfig?': type({
        'startTime?': type(StringDateTimeSchema).and(
          type('unknown').describe(
            'The time a job will begin rollout of the job document to all devices in the target group for a job. The <code>startTime</code> can be scheduled up to a year in advance and must be scheduled a minimum of thirty minutes from the current time. The date and time format for the <code>startTime</code> is YYYY-MM-DD for the date and HH:MM for the time.',
          ),
        ),
        'endTime?': type(StringDateTimeSchema).and(
          type('unknown').describe(
            'The time a job will stop rollout of the job document to all devices in the target group for a job. The <code>endTime</code> must take place no later than two years from the current time and be scheduled a minimum of thirty minutes from the current time. The minimum duration between <code>startTime</code> and <code>endTime</code> is thirty minutes. The maximum duration between <code>startTime</code> and <code>endTime</code> is two years. The date and time format for the <code>endTime</code> is YYYY-MM-DD for the date and HH:MM for the time.',
          ),
        ),
        'endBehavior?': type(JobEndBehaviorSchema).and(
          type('unknown').describe(
            'Specifies the end behavior for all job executions after a job reaches the selected <code>endTime</code>. If <code>endTime</code> is not selected when creating the job, then <code>endBehavior</code> does not apply.',
          ),
        ),
        'maintenanceWindows?': type(MaintenanceWindowsSchema).and(
          type('unknown').describe(
            'An optional configuration within the <code>SchedulingConfig</code> to setup a recurring maintenance window with a predetermined start time and duration for the rollout of a job document to all devices in a target group for a job.',
          ),
        ),
      }).describe(
        'Specifies the date and time that a job will begin the rollout of the job document to all devices in the target group. Additionally, you can specify the end behavior for each job execution when it reaches the scheduled end time.',
      ),
    }),
  )
  .output(CreateJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteJobsJobId = os
  .route({
    method: 'DELETE',
    path: '/jobs/{jobId}',
    description:
      '<p>Deletes a job and its related job executions.</p> <p>Deleting a job may take time, depending on the number of job executions created for the job and various other factors. While the job is being deleted, the status of the job will be shown as "DELETION_IN_PROGRESS". Attempting to delete or cancel a job whose status is already "DELETION_IN_PROGRESS" will result in an error.</p> <p>Only 10 jobs may have status "DELETION_IN_PROGRESS" at the same time, or a LimitExceededException will occur.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteJob</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      jobId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'namespaceId?': type('string').and(/[a-zA-Z0-9_-]+/),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchJobsJobId = os
  .route({
    method: 'PATCH',
    path: '/jobs/{jobId}',
    description:
      '<p>Updates supported fields of the specified job.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateJob</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      jobId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'namespaceId?': type('string').and(/[a-zA-Z0-9_-]+/),
      'description?': type('string')
        .and(/[^\p{C}]+/u)
        .narrow((data, ctx) => [...data].length <= 2028 || ctx.mustBe('at most 2028 characters'))
        .describe('A short text description of the job.'),
      'presignedUrlConfig?': type({
        'roleArn?': type(RoleArnSchema).and(
          type('unknown').describe(
            '<p>The ARN of an IAM role that grants grants permission to download files from the S3 bucket where the job data/updates are stored. The role must also grant permission for IoT to download the files.</p> <important> <p>For information about addressing the confused deputy problem, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/cross-service-confused-deputy-prevention.html">cross-service confused deputy prevention</a> in the <i>Amazon Web Services IoT Core developer guide</i>.</p> </important>',
          ),
        ),
        'expiresInSec?': type(ExpiresInSecSchema).and(
          type('unknown').describe(
            'How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value is 3600 seconds. Pre-signed URLs are generated when Jobs receives an MQTT request for the job document.',
          ),
        ),
      }).describe('Configuration for pre-signed S3 URLs.'),
      'jobExecutionsRolloutConfig?': type({
        'maximumPerMinute?': type(MaxJobExecutionsPerMinSchema).and(
          type('unknown').describe(
            'The maximum number of things that will be notified of a pending job, per minute. This parameter allows you to create a staged rollout.',
          ),
        ),
        'exponentialRate?': type(ExponentialRolloutRateSchema).and(
          type('unknown').describe(
            'The rate of increase for a job rollout. This parameter allows you to define an exponential rate for a job rollout.',
          ),
        ),
      }).describe('Allows you to create a staged rollout of a job.'),
      'abortConfig?': type({
        'criteriaList?': type(AbortCriteriaListSchema).and(
          type('unknown').describe(
            'The list of criteria that determine when and how to abort the job.',
          ),
        ),
      }).describe('The criteria that determine when and how a job abort takes place.'),
      'timeoutConfig?': type({
        'inProgressTimeoutInMinutes?': type(InProgressTimeoutInMinutesSchema).and(
          type('unknown').describe(
            "Specifies the amount of time, in minutes, this device has to finish execution of this job. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The in progress timer can't be updated and will apply to all job executions for the job. Whenever a job execution remains in the IN_PROGRESS status for longer than this interval, the job execution will fail and switch to the terminal <code>TIMED_OUT</code> status.",
          ),
        ),
      }).describe(
        'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
      ),
      'jobExecutionsRetryConfig?': type({
        'criteriaList?': type(RetryCriteriaListSchema).and(
          type('unknown').describe(
            'The list of criteria that determines how many retries are allowed for each failure type for a job.',
          ),
        ),
      }).describe(
        'The configuration that determines how many retries are allowed for each failure type for a job.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsJobIdJobDocument = os
  .route({
    method: 'GET',
    path: '/jobs/{jobId}/job-document',
    description:
      '<p>Gets a job document.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetJobDocument</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      jobId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    }),
  )
  .output(GetJobDocumentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsJobIdThings = os
  .route({
    method: 'GET',
    path: '/jobs/{jobId}/things',
    description:
      '<p>Lists the job executions for a job.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListJobExecutionsForJob</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      jobId: type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'status?': type(
        "'QUEUED' | 'IN_PROGRESS' | 'SUCCEEDED' | 'FAILED' | 'TIMED_OUT' | 'REJECTED' | 'REMOVED' | 'CANCELED'",
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'nextToken?': type('string'),
    }),
  )
  .output(ListJobExecutionsForJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobs = os
  .route({
    method: 'GET',
    path: '/jobs',
    description:
      '<p>Lists jobs.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListJobs</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'status?': type(
        "'IN_PROGRESS' | 'CANCELED' | 'COMPLETED' | 'DELETION_IN_PROGRESS' | 'SCHEDULED'",
      ),
      'targetSelection?': type("'CONTINUOUS' | 'SNAPSHOT'"),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'nextToken?': type('string'),
      'thingGroupName?': type('string')
        .and(/[a-zA-Z0-9:_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'thingGroupId?': type('string')
        .and(/[a-zA-Z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'namespaceId?': type('string').and(/[a-zA-Z0-9_-]+/),
    }),
  )
  .output(ListJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
