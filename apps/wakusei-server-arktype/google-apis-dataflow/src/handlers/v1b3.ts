import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DeleteSnapshotResponseSchema,
  EnvironmentSchema,
  ExecutionStageStateSchema,
  GetDebugConfigResponseSchema,
  GetTemplateResponseSchema,
  JobExecutionDetailsSchema,
  JobExecutionInfoSchema,
  JobMetadataSchema,
  JobMetricsSchema,
  JobSchema,
  LaunchFlexTemplateParameterSchema,
  LaunchFlexTemplateResponseSchema,
  LaunchTemplateResponseSchema,
  LeaseWorkItemResponseSchema,
  ListJobMessagesResponseSchema,
  ListJobsResponseSchema,
  ListSnapshotsResponseSchema,
  PipelineDescriptionSchema,
  ReportWorkItemStatusResponseSchema,
  RuntimeEnvironmentSchema,
  SendDebugCaptureResponseSchema,
  SendWorkerMessagesResponseSchema,
  SnapshotSchema,
  StageExecutionDetailsSchema,
  StepSchema,
  WorkItemStatusSchema,
  WorkerMessageSchema,
} from '../components'

export const postV1b3ProjectsProjectIdWorkerMessages = os
  .route({
    method: 'POST',
    path: '/v1b3/projects/{projectId}/WorkerMessages',
    tags: ['projects'],
    description: 'Send a worker_message to the service.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'location?': type('string').describe(
        'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the job.',
      ),
      'workerMessages?': type(WorkerMessageSchema).array().describe('The WorkerMessages to send.'),
    }),
  )
  .output(SendWorkerMessagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1b3ProjectsProjectIdJobs = os
  .route({
    method: 'GET',
    path: '/v1b3/projects/{projectId}/jobs',
    tags: ['projects'],
    description:
      'List the jobs of a project. To list the jobs of a project in a region, we recommend using `projects.locations.jobs.list` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). To list the all jobs across all regions, use `projects.jobs.aggregated`. Using `projects.jobs.list` is not recommended, as you can only get the list of jobs that are running in `us-central1`.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type("'UNKNOWN' | 'ALL' | 'TERMINATED' | 'ACTIVE'"),
      'location?': type('string'),
      'name?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'view?': type(
        "'JOB_VIEW_UNKNOWN' | 'JOB_VIEW_SUMMARY' | 'JOB_VIEW_ALL' | 'JOB_VIEW_DESCRIPTION'",
      ),
    }),
  )
  .output(ListJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1b3ProjectsProjectIdJobs = os
  .route({
    method: 'POST',
    path: '/v1b3/projects/{projectId}/jobs',
    tags: ['projects'],
    description:
      'Creates a Cloud Dataflow job. To create a job, we recommend using `projects.locations.jobs.create` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.create` is not recommended, as your job will always start in `us-central1`. Do not enter confidential information when you supply string values using the API.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'location?': type('string'),
      'replaceJobId?': type('string'),
      'view?': type(
        "'JOB_VIEW_UNKNOWN' | 'JOB_VIEW_SUMMARY' | 'JOB_VIEW_ALL' | 'JOB_VIEW_DESCRIPTION'",
      ),
      'clientRequestId?': type('string').describe(
        "The client's unique identifier of the job, re-used across retried attempts. If this field is set, the service will ensure its uniqueness. The request to create a job will fail if the service has knowledge of a previously submitted job with the same client's ID and job name. The caller may use this field to ensure idempotence of job creation across retried attempts to create a job. By default, the field is empty and, in that case, the service ignores it.",
      ),
      'createTime?': type('string').describe(
        'The timestamp when the job was initially created. Immutable and set by the Cloud Dataflow service.',
      ),
      'createdFromSnapshotId?': type('string').describe(
        "If this is specified, the job's initial state is populated from the given snapshot.",
      ),
      'currentState?': type(
        "'JOB_STATE_UNKNOWN' | 'JOB_STATE_STOPPED' | 'JOB_STATE_RUNNING' | 'JOB_STATE_DONE' | 'JOB_STATE_FAILED' | 'JOB_STATE_CANCELLED' | 'JOB_STATE_UPDATED' | 'JOB_STATE_DRAINING' | 'JOB_STATE_DRAINED' | 'JOB_STATE_PENDING' | 'JOB_STATE_CANCELLING' | 'JOB_STATE_QUEUED' | 'JOB_STATE_RESOURCE_CLEANING_UP'",
      ).describe(
        'The current state of the job. Jobs are created in the `JOB_STATE_STOPPED` state unless otherwise specified. A job in the `JOB_STATE_RUNNING` state may asynchronously enter a terminal state. After a job has reached a terminal state, no further state updates may be made. This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
      ),
      'currentStateTime?': type('string').describe(
        'The timestamp associated with the current state.',
      ),
      'environment?': EnvironmentSchema,
      'executionInfo?': JobExecutionInfoSchema,
      'id?': type('string').describe(
        'The unique ID of this job. This field is set by the Cloud Dataflow service when the Job is created, and is immutable for the life of the job.',
      ),
      'jobMetadata?': JobMetadataSchema,
      'labels?': type({ '[string]': 'string' }).describe(
        'User-defined labels for this job. The labels map can contain no more than 64 entries. Entries of the labels map are UTF8 strings that comply with the following restrictions: * Keys must conform to regexp: \\p{Ll}\\p{Lo}{0,62} * Values must conform to regexp: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} * Both keys and values are additionally constrained to be <= 128 bytes in size.',
      ),
      'name?': type('string').describe(
        'The user-specified Cloud Dataflow job name. Only one Job with a given name can exist in a project within one region at any given time. Jobs in different regions can have the same name. If a caller attempts to create a Job with the same name as an already-existing Job, the attempt returns the existing Job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
      ),
      'pipelineDescription?': PipelineDescriptionSchema,
      'replacedByJobId?': type('string').describe(
        'If another job is an update of this job (and thus, this job is in `JOB_STATE_UPDATED`), this field contains the ID of that job.',
      ),
      'requestedState?': type(
        "'JOB_STATE_UNKNOWN' | 'JOB_STATE_STOPPED' | 'JOB_STATE_RUNNING' | 'JOB_STATE_DONE' | 'JOB_STATE_FAILED' | 'JOB_STATE_CANCELLED' | 'JOB_STATE_UPDATED' | 'JOB_STATE_DRAINING' | 'JOB_STATE_DRAINED' | 'JOB_STATE_PENDING' | 'JOB_STATE_CANCELLING' | 'JOB_STATE_QUEUED' | 'JOB_STATE_RESOURCE_CLEANING_UP'",
      ).describe(
        "The job's requested state. `UpdateJob` may be used to switch between the `JOB_STATE_STOPPED` and `JOB_STATE_RUNNING` states, by setting requested_state. `UpdateJob` may also be used to directly set a job's requested state to `JOB_STATE_CANCELLED` or `JOB_STATE_DONE`, irrevocably terminating the job if it has not already reached a terminal state.",
      ),
      'satisfiesPzs?': type('boolean').describe(
        'Reserved for future use. This field is set only in responses from the server; it is ignored if it is set in any requests.',
      ),
      'stageStates?': type(ExecutionStageStateSchema)
        .array()
        .describe(
          'This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
        ),
      'startTime?': type('string').describe(
        'The timestamp when the job was started (transitioned to JOB_STATE_PENDING). Flexible resource scheduling jobs are started with some delay after job creation, so start_time is unset before start and is updated when the job is started by the Cloud Dataflow service. For other jobs, start_time always equals to create_time and is immutable and set by the Cloud Dataflow service.',
      ),
      'steps?': type(StepSchema)
        .array()
        .describe(
          'Exactly one of step or steps_location should be specified. The top-level steps that constitute the entire job. Only retrieved with JOB_VIEW_ALL.',
        ),
      'stepsLocation?': type('string').describe(
        'The Cloud Storage location where the steps are stored.',
      ),
      'tempFiles?': type('string[]').describe(
        'A set of files the system should be aware of that are used for temporary storage. These temporary files will be removed on job completion. No duplicates are allowed. No file patterns are supported. The supported files are: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
      ),
      'transformNameMapping?': type({ '[string]': 'string' }).describe(
        'The map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
      ),
      'type?': type("'JOB_TYPE_UNKNOWN' | 'JOB_TYPE_BATCH' | 'JOB_TYPE_STREAMING'").describe(
        'The type of Cloud Dataflow job.',
      ),
    }),
  )
  .output(JobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1b3ProjectsProjectIdJobsJobId = os
  .route({
    method: 'GET',
    path: '/v1b3/projects/{projectId}/jobs/{jobId}',
    tags: ['projects'],
    description:
      'Gets the state of the specified Cloud Dataflow job. To get the state of a job, we recommend using `projects.locations.jobs.get` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.get` is not recommended, as you can only get the state of jobs that are running in `us-central1`.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      jobId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'location?': type('string'),
      'view?': type(
        "'JOB_VIEW_UNKNOWN' | 'JOB_VIEW_SUMMARY' | 'JOB_VIEW_ALL' | 'JOB_VIEW_DESCRIPTION'",
      ),
    }),
  )
  .output(JobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1b3ProjectsProjectIdJobsJobId = os
  .route({
    method: 'PUT',
    path: '/v1b3/projects/{projectId}/jobs/{jobId}',
    tags: ['projects'],
    description:
      'Updates the state of an existing Cloud Dataflow job. To update the state of an existing job, we recommend using `projects.locations.jobs.update` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.update` is not recommended, as you can only update the state of jobs that are running in `us-central1`.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      jobId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'location?': type('string'),
      'updateMask?': type('string'),
      'clientRequestId?': type('string').describe(
        "The client's unique identifier of the job, re-used across retried attempts. If this field is set, the service will ensure its uniqueness. The request to create a job will fail if the service has knowledge of a previously submitted job with the same client's ID and job name. The caller may use this field to ensure idempotence of job creation across retried attempts to create a job. By default, the field is empty and, in that case, the service ignores it.",
      ),
      'createTime?': type('string').describe(
        'The timestamp when the job was initially created. Immutable and set by the Cloud Dataflow service.',
      ),
      'createdFromSnapshotId?': type('string').describe(
        "If this is specified, the job's initial state is populated from the given snapshot.",
      ),
      'currentState?': type(
        "'JOB_STATE_UNKNOWN' | 'JOB_STATE_STOPPED' | 'JOB_STATE_RUNNING' | 'JOB_STATE_DONE' | 'JOB_STATE_FAILED' | 'JOB_STATE_CANCELLED' | 'JOB_STATE_UPDATED' | 'JOB_STATE_DRAINING' | 'JOB_STATE_DRAINED' | 'JOB_STATE_PENDING' | 'JOB_STATE_CANCELLING' | 'JOB_STATE_QUEUED' | 'JOB_STATE_RESOURCE_CLEANING_UP'",
      ).describe(
        'The current state of the job. Jobs are created in the `JOB_STATE_STOPPED` state unless otherwise specified. A job in the `JOB_STATE_RUNNING` state may asynchronously enter a terminal state. After a job has reached a terminal state, no further state updates may be made. This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
      ),
      'currentStateTime?': type('string').describe(
        'The timestamp associated with the current state.',
      ),
      'environment?': EnvironmentSchema,
      'executionInfo?': JobExecutionInfoSchema,
      'id?': type('string').describe(
        'The unique ID of this job. This field is set by the Cloud Dataflow service when the Job is created, and is immutable for the life of the job.',
      ),
      'jobMetadata?': JobMetadataSchema,
      'labels?': type({ '[string]': 'string' }).describe(
        'User-defined labels for this job. The labels map can contain no more than 64 entries. Entries of the labels map are UTF8 strings that comply with the following restrictions: * Keys must conform to regexp: \\p{Ll}\\p{Lo}{0,62} * Values must conform to regexp: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} * Both keys and values are additionally constrained to be <= 128 bytes in size.',
      ),
      'name?': type('string').describe(
        'The user-specified Cloud Dataflow job name. Only one Job with a given name can exist in a project within one region at any given time. Jobs in different regions can have the same name. If a caller attempts to create a Job with the same name as an already-existing Job, the attempt returns the existing Job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
      ),
      'pipelineDescription?': PipelineDescriptionSchema,
      'replaceJobId?': type('string').describe(
        'If this job is an update of an existing job, this field is the job ID of the job it replaced. When sending a `CreateJobRequest`, you can update a job by specifying it here. The job named here is stopped, and its intermediate state is transferred to this job.',
      ),
      'replacedByJobId?': type('string').describe(
        'If another job is an update of this job (and thus, this job is in `JOB_STATE_UPDATED`), this field contains the ID of that job.',
      ),
      'requestedState?': type(
        "'JOB_STATE_UNKNOWN' | 'JOB_STATE_STOPPED' | 'JOB_STATE_RUNNING' | 'JOB_STATE_DONE' | 'JOB_STATE_FAILED' | 'JOB_STATE_CANCELLED' | 'JOB_STATE_UPDATED' | 'JOB_STATE_DRAINING' | 'JOB_STATE_DRAINED' | 'JOB_STATE_PENDING' | 'JOB_STATE_CANCELLING' | 'JOB_STATE_QUEUED' | 'JOB_STATE_RESOURCE_CLEANING_UP'",
      ).describe(
        "The job's requested state. `UpdateJob` may be used to switch between the `JOB_STATE_STOPPED` and `JOB_STATE_RUNNING` states, by setting requested_state. `UpdateJob` may also be used to directly set a job's requested state to `JOB_STATE_CANCELLED` or `JOB_STATE_DONE`, irrevocably terminating the job if it has not already reached a terminal state.",
      ),
      'satisfiesPzs?': type('boolean').describe(
        'Reserved for future use. This field is set only in responses from the server; it is ignored if it is set in any requests.',
      ),
      'stageStates?': type(ExecutionStageStateSchema)
        .array()
        .describe(
          'This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
        ),
      'startTime?': type('string').describe(
        'The timestamp when the job was started (transitioned to JOB_STATE_PENDING). Flexible resource scheduling jobs are started with some delay after job creation, so start_time is unset before start and is updated when the job is started by the Cloud Dataflow service. For other jobs, start_time always equals to create_time and is immutable and set by the Cloud Dataflow service.',
      ),
      'steps?': type(StepSchema)
        .array()
        .describe(
          'Exactly one of step or steps_location should be specified. The top-level steps that constitute the entire job. Only retrieved with JOB_VIEW_ALL.',
        ),
      'stepsLocation?': type('string').describe(
        'The Cloud Storage location where the steps are stored.',
      ),
      'tempFiles?': type('string[]').describe(
        'A set of files the system should be aware of that are used for temporary storage. These temporary files will be removed on job completion. No duplicates are allowed. No file patterns are supported. The supported files are: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
      ),
      'transformNameMapping?': type({ '[string]': 'string' }).describe(
        'The map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
      ),
      'type?': type("'JOB_TYPE_UNKNOWN' | 'JOB_TYPE_BATCH' | 'JOB_TYPE_STREAMING'").describe(
        'The type of Cloud Dataflow job.',
      ),
    }),
  )
  .output(JobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1b3ProjectsProjectIdJobsJobIdDebugGetConfig = os
  .route({
    method: 'POST',
    path: '/v1b3/projects/{projectId}/jobs/{jobId}/debug/getConfig',
    tags: ['projects'],
    description: 'Get encoded debug configuration for component. Not cacheable.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      jobId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'componentId?': type('string').describe(
        'The internal component id for which debug configuration is requested.',
      ),
      'location?': type('string').describe(
        'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the job specified by job_id.',
      ),
      'workerId?': type('string').describe('The worker id, i.e., VM hostname.'),
    }),
  )
  .output(GetDebugConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1b3ProjectsProjectIdJobsJobIdDebugSendCapture = os
  .route({
    method: 'POST',
    path: '/v1b3/projects/{projectId}/jobs/{jobId}/debug/sendCapture',
    tags: ['projects'],
    description: 'Send encoded debug capture data for component.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      jobId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'componentId?': type('string').describe(
        'The internal component id for which debug information is sent.',
      ),
      'data?': type('string').describe('The encoded debug information.'),
      'dataFormat?': type(
        "'DATA_FORMAT_UNSPECIFIED' | 'RAW' | 'JSON' | 'ZLIB' | 'BROTLI'",
      ).describe('Format for the data field above (id=5).'),
      'location?': type('string').describe(
        'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the job specified by job_id.',
      ),
      'workerId?': type('string').describe('The worker id, i.e., VM hostname.'),
    }),
  )
  .output(SendDebugCaptureResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1b3ProjectsProjectIdJobsJobIdMessages = os
  .route({
    method: 'GET',
    path: '/v1b3/projects/{projectId}/jobs/{jobId}/messages',
    tags: ['projects'],
    description:
      'Request the job status. To request the status of a job, we recommend using `projects.locations.jobs.messages.list` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.messages.list` is not recommended, as you can only request the status of jobs that are running in `us-central1`.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      jobId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'endTime?': type('string'),
      'location?': type('string'),
      'minimumImportance?': type(
        "'JOB_MESSAGE_IMPORTANCE_UNKNOWN' | 'JOB_MESSAGE_DEBUG' | 'JOB_MESSAGE_DETAILED' | 'JOB_MESSAGE_BASIC' | 'JOB_MESSAGE_WARNING' | 'JOB_MESSAGE_ERROR'",
      ),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'startTime?': type('string'),
    }),
  )
  .output(ListJobMessagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1b3ProjectsProjectIdJobsJobIdMetrics = os
  .route({
    method: 'GET',
    path: '/v1b3/projects/{projectId}/jobs/{jobId}/metrics',
    tags: ['projects'],
    description:
      'Request the job status. To request the status of a job, we recommend using `projects.locations.jobs.getMetrics` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.getMetrics` is not recommended, as you can only request the status of jobs that are running in `us-central1`.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      jobId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'location?': type('string'),
      'startTime?': type('string'),
    }),
  )
  .output(JobMetricsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1b3ProjectsProjectIdJobsJobIdWorkItemsLease = os
  .route({
    method: 'POST',
    path: '/v1b3/projects/{projectId}/jobs/{jobId}/workItems:lease',
    tags: ['projects'],
    description: 'Leases a dataflow WorkItem to run.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      jobId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'currentWorkerTime?': type('string').describe('The current timestamp at the worker.'),
      'location?': type('string').describe(
        "The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the WorkItem's job.",
      ),
      'requestedLeaseDuration?': type('string').describe('The initial lease period.'),
      'unifiedWorkerRequest?': type({
        '[string]': type('unknown').describe(
          'Properties of the object. Contains field @type with type URL.',
        ),
      }).describe('Untranslated bag-of-bytes WorkRequest from UnifiedWorker.'),
      'workItemTypes?': type('string[]').describe('Filter for WorkItem type.'),
      'workerCapabilities?': type('string[]').describe(
        'Worker capabilities. WorkItems might be limited to workers with specific capabilities.',
      ),
      'workerId?': type('string').describe(
        'Identifies the worker leasing work -- typically the ID of the virtual machine running the worker.',
      ),
    }),
  )
  .output(LeaseWorkItemResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1b3ProjectsProjectIdJobsJobIdWorkItemsReportStatus = os
  .route({
    method: 'POST',
    path: '/v1b3/projects/{projectId}/jobs/{jobId}/workItems:reportStatus',
    tags: ['projects'],
    description: 'Reports the status of dataflow WorkItems leased by a worker.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      jobId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'currentWorkerTime?': type('string').describe('The current timestamp at the worker.'),
      'location?': type('string').describe(
        "The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the WorkItem's job.",
      ),
      'unifiedWorkerRequest?': type({
        '[string]': type('unknown').describe(
          'Properties of the object. Contains field @type with type URL.',
        ),
      }).describe('Untranslated bag-of-bytes WorkProgressUpdateRequest from UnifiedWorker.'),
      'workItemStatuses?': type(WorkItemStatusSchema)
        .array()
        .describe(
          'The order is unimportant, except that the order of the WorkItemServiceState messages in the ReportWorkItemStatusResponse corresponds to the order of WorkItemStatus messages here.',
        ),
      'workerId?': type('string').describe(
        'The ID of the worker reporting the WorkItem status. If this does not match the ID of the worker which the Dataflow service believes currently has the lease on the WorkItem, the report will be dropped (with an error response).',
      ),
    }),
  )
  .output(ReportWorkItemStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1b3ProjectsProjectIdJobsJobIdSnapshot = os
  .route({
    method: 'POST',
    path: '/v1b3/projects/{projectId}/jobs/{jobId}:snapshot',
    tags: ['projects'],
    description: 'Snapshot the state of a streaming job.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      jobId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'description?': type('string').describe(
        'User specified description of the snapshot. Maybe empty.',
      ),
      'location?': type('string').describe('The location that contains this job.'),
      'snapshotSources?': type('boolean').describe(
        'If true, perform snapshots for sources which support this.',
      ),
      'ttl?': type('string').describe('TTL for the snapshot.'),
    }),
  )
  .output(SnapshotSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1b3ProjectsProjectIdJobsAggregated = os
  .route({
    method: 'GET',
    path: '/v1b3/projects/{projectId}/jobs:aggregated',
    tags: ['projects'],
    description: 'List the jobs of a project across all regions.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type("'UNKNOWN' | 'ALL' | 'TERMINATED' | 'ACTIVE'"),
      'location?': type('string'),
      'name?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'view?': type(
        "'JOB_VIEW_UNKNOWN' | 'JOB_VIEW_SUMMARY' | 'JOB_VIEW_ALL' | 'JOB_VIEW_DESCRIPTION'",
      ),
    }),
  )
  .output(ListJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1b3ProjectsProjectIdLocationsLocationWorkerMessages = os
  .route({
    method: 'POST',
    path: '/v1b3/projects/{projectId}/locations/{location}/WorkerMessages',
    tags: ['projects'],
    description: 'Send a worker_message to the service.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      location: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'workerMessages?': type(WorkerMessageSchema).array().describe('The WorkerMessages to send.'),
    }),
  )
  .output(SendWorkerMessagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1b3ProjectsProjectIdLocationsLocationFlexTemplatesLaunch = os
  .route({
    method: 'POST',
    path: '/v1b3/projects/{projectId}/locations/{location}/flexTemplates:launch',
    tags: ['projects'],
    description: 'Launch a job with a FlexTemplate.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      location: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'launchParameter?': LaunchFlexTemplateParameterSchema,
      'validateOnly?': type('boolean').describe(
        'If true, the request is validated but not actually executed. Defaults to false.',
      ),
    }),
  )
  .output(LaunchFlexTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1b3ProjectsProjectIdLocationsLocationJobs = os
  .route({
    method: 'GET',
    path: '/v1b3/projects/{projectId}/locations/{location}/jobs',
    tags: ['projects'],
    description:
      'List the jobs of a project. To list the jobs of a project in a region, we recommend using `projects.locations.jobs.list` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). To list the all jobs across all regions, use `projects.jobs.aggregated`. Using `projects.jobs.list` is not recommended, as you can only get the list of jobs that are running in `us-central1`.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      location: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type("'UNKNOWN' | 'ALL' | 'TERMINATED' | 'ACTIVE'"),
      'name?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'view?': type(
        "'JOB_VIEW_UNKNOWN' | 'JOB_VIEW_SUMMARY' | 'JOB_VIEW_ALL' | 'JOB_VIEW_DESCRIPTION'",
      ),
    }),
  )
  .output(ListJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1b3ProjectsProjectIdLocationsLocationJobs = os
  .route({
    method: 'POST',
    path: '/v1b3/projects/{projectId}/locations/{location}/jobs',
    tags: ['projects'],
    description:
      'Creates a Cloud Dataflow job. To create a job, we recommend using `projects.locations.jobs.create` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.create` is not recommended, as your job will always start in `us-central1`. Do not enter confidential information when you supply string values using the API.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      location: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'replaceJobId?': type('string'),
      'view?': type(
        "'JOB_VIEW_UNKNOWN' | 'JOB_VIEW_SUMMARY' | 'JOB_VIEW_ALL' | 'JOB_VIEW_DESCRIPTION'",
      ),
      'clientRequestId?': type('string').describe(
        "The client's unique identifier of the job, re-used across retried attempts. If this field is set, the service will ensure its uniqueness. The request to create a job will fail if the service has knowledge of a previously submitted job with the same client's ID and job name. The caller may use this field to ensure idempotence of job creation across retried attempts to create a job. By default, the field is empty and, in that case, the service ignores it.",
      ),
      'createTime?': type('string').describe(
        'The timestamp when the job was initially created. Immutable and set by the Cloud Dataflow service.',
      ),
      'createdFromSnapshotId?': type('string').describe(
        "If this is specified, the job's initial state is populated from the given snapshot.",
      ),
      'currentState?': type(
        "'JOB_STATE_UNKNOWN' | 'JOB_STATE_STOPPED' | 'JOB_STATE_RUNNING' | 'JOB_STATE_DONE' | 'JOB_STATE_FAILED' | 'JOB_STATE_CANCELLED' | 'JOB_STATE_UPDATED' | 'JOB_STATE_DRAINING' | 'JOB_STATE_DRAINED' | 'JOB_STATE_PENDING' | 'JOB_STATE_CANCELLING' | 'JOB_STATE_QUEUED' | 'JOB_STATE_RESOURCE_CLEANING_UP'",
      ).describe(
        'The current state of the job. Jobs are created in the `JOB_STATE_STOPPED` state unless otherwise specified. A job in the `JOB_STATE_RUNNING` state may asynchronously enter a terminal state. After a job has reached a terminal state, no further state updates may be made. This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
      ),
      'currentStateTime?': type('string').describe(
        'The timestamp associated with the current state.',
      ),
      'environment?': EnvironmentSchema,
      'executionInfo?': JobExecutionInfoSchema,
      'id?': type('string').describe(
        'The unique ID of this job. This field is set by the Cloud Dataflow service when the Job is created, and is immutable for the life of the job.',
      ),
      'jobMetadata?': JobMetadataSchema,
      'labels?': type({ '[string]': 'string' }).describe(
        'User-defined labels for this job. The labels map can contain no more than 64 entries. Entries of the labels map are UTF8 strings that comply with the following restrictions: * Keys must conform to regexp: \\p{Ll}\\p{Lo}{0,62} * Values must conform to regexp: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} * Both keys and values are additionally constrained to be <= 128 bytes in size.',
      ),
      'name?': type('string').describe(
        'The user-specified Cloud Dataflow job name. Only one Job with a given name can exist in a project within one region at any given time. Jobs in different regions can have the same name. If a caller attempts to create a Job with the same name as an already-existing Job, the attempt returns the existing Job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
      ),
      'pipelineDescription?': PipelineDescriptionSchema,
      'replacedByJobId?': type('string').describe(
        'If another job is an update of this job (and thus, this job is in `JOB_STATE_UPDATED`), this field contains the ID of that job.',
      ),
      'requestedState?': type(
        "'JOB_STATE_UNKNOWN' | 'JOB_STATE_STOPPED' | 'JOB_STATE_RUNNING' | 'JOB_STATE_DONE' | 'JOB_STATE_FAILED' | 'JOB_STATE_CANCELLED' | 'JOB_STATE_UPDATED' | 'JOB_STATE_DRAINING' | 'JOB_STATE_DRAINED' | 'JOB_STATE_PENDING' | 'JOB_STATE_CANCELLING' | 'JOB_STATE_QUEUED' | 'JOB_STATE_RESOURCE_CLEANING_UP'",
      ).describe(
        "The job's requested state. `UpdateJob` may be used to switch between the `JOB_STATE_STOPPED` and `JOB_STATE_RUNNING` states, by setting requested_state. `UpdateJob` may also be used to directly set a job's requested state to `JOB_STATE_CANCELLED` or `JOB_STATE_DONE`, irrevocably terminating the job if it has not already reached a terminal state.",
      ),
      'satisfiesPzs?': type('boolean').describe(
        'Reserved for future use. This field is set only in responses from the server; it is ignored if it is set in any requests.',
      ),
      'stageStates?': type(ExecutionStageStateSchema)
        .array()
        .describe(
          'This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
        ),
      'startTime?': type('string').describe(
        'The timestamp when the job was started (transitioned to JOB_STATE_PENDING). Flexible resource scheduling jobs are started with some delay after job creation, so start_time is unset before start and is updated when the job is started by the Cloud Dataflow service. For other jobs, start_time always equals to create_time and is immutable and set by the Cloud Dataflow service.',
      ),
      'steps?': type(StepSchema)
        .array()
        .describe(
          'Exactly one of step or steps_location should be specified. The top-level steps that constitute the entire job. Only retrieved with JOB_VIEW_ALL.',
        ),
      'stepsLocation?': type('string').describe(
        'The Cloud Storage location where the steps are stored.',
      ),
      'tempFiles?': type('string[]').describe(
        'A set of files the system should be aware of that are used for temporary storage. These temporary files will be removed on job completion. No duplicates are allowed. No file patterns are supported. The supported files are: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
      ),
      'transformNameMapping?': type({ '[string]': 'string' }).describe(
        'The map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
      ),
      'type?': type("'JOB_TYPE_UNKNOWN' | 'JOB_TYPE_BATCH' | 'JOB_TYPE_STREAMING'").describe(
        'The type of Cloud Dataflow job.',
      ),
    }),
  )
  .output(JobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1b3ProjectsProjectIdLocationsLocationJobsJobId = os
  .route({
    method: 'GET',
    path: '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}',
    tags: ['projects'],
    description:
      'Gets the state of the specified Cloud Dataflow job. To get the state of a job, we recommend using `projects.locations.jobs.get` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.get` is not recommended, as you can only get the state of jobs that are running in `us-central1`.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      location: type('string'),
      jobId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'view?': type(
        "'JOB_VIEW_UNKNOWN' | 'JOB_VIEW_SUMMARY' | 'JOB_VIEW_ALL' | 'JOB_VIEW_DESCRIPTION'",
      ),
    }),
  )
  .output(JobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1b3ProjectsProjectIdLocationsLocationJobsJobId = os
  .route({
    method: 'PUT',
    path: '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}',
    tags: ['projects'],
    description:
      'Updates the state of an existing Cloud Dataflow job. To update the state of an existing job, we recommend using `projects.locations.jobs.update` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.update` is not recommended, as you can only update the state of jobs that are running in `us-central1`.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      location: type('string'),
      jobId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'updateMask?': type('string'),
      'clientRequestId?': type('string').describe(
        "The client's unique identifier of the job, re-used across retried attempts. If this field is set, the service will ensure its uniqueness. The request to create a job will fail if the service has knowledge of a previously submitted job with the same client's ID and job name. The caller may use this field to ensure idempotence of job creation across retried attempts to create a job. By default, the field is empty and, in that case, the service ignores it.",
      ),
      'createTime?': type('string').describe(
        'The timestamp when the job was initially created. Immutable and set by the Cloud Dataflow service.',
      ),
      'createdFromSnapshotId?': type('string').describe(
        "If this is specified, the job's initial state is populated from the given snapshot.",
      ),
      'currentState?': type(
        "'JOB_STATE_UNKNOWN' | 'JOB_STATE_STOPPED' | 'JOB_STATE_RUNNING' | 'JOB_STATE_DONE' | 'JOB_STATE_FAILED' | 'JOB_STATE_CANCELLED' | 'JOB_STATE_UPDATED' | 'JOB_STATE_DRAINING' | 'JOB_STATE_DRAINED' | 'JOB_STATE_PENDING' | 'JOB_STATE_CANCELLING' | 'JOB_STATE_QUEUED' | 'JOB_STATE_RESOURCE_CLEANING_UP'",
      ).describe(
        'The current state of the job. Jobs are created in the `JOB_STATE_STOPPED` state unless otherwise specified. A job in the `JOB_STATE_RUNNING` state may asynchronously enter a terminal state. After a job has reached a terminal state, no further state updates may be made. This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
      ),
      'currentStateTime?': type('string').describe(
        'The timestamp associated with the current state.',
      ),
      'environment?': EnvironmentSchema,
      'executionInfo?': JobExecutionInfoSchema,
      'id?': type('string').describe(
        'The unique ID of this job. This field is set by the Cloud Dataflow service when the Job is created, and is immutable for the life of the job.',
      ),
      'jobMetadata?': JobMetadataSchema,
      'labels?': type({ '[string]': 'string' }).describe(
        'User-defined labels for this job. The labels map can contain no more than 64 entries. Entries of the labels map are UTF8 strings that comply with the following restrictions: * Keys must conform to regexp: \\p{Ll}\\p{Lo}{0,62} * Values must conform to regexp: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} * Both keys and values are additionally constrained to be <= 128 bytes in size.',
      ),
      'name?': type('string').describe(
        'The user-specified Cloud Dataflow job name. Only one Job with a given name can exist in a project within one region at any given time. Jobs in different regions can have the same name. If a caller attempts to create a Job with the same name as an already-existing Job, the attempt returns the existing Job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
      ),
      'pipelineDescription?': PipelineDescriptionSchema,
      'replaceJobId?': type('string').describe(
        'If this job is an update of an existing job, this field is the job ID of the job it replaced. When sending a `CreateJobRequest`, you can update a job by specifying it here. The job named here is stopped, and its intermediate state is transferred to this job.',
      ),
      'replacedByJobId?': type('string').describe(
        'If another job is an update of this job (and thus, this job is in `JOB_STATE_UPDATED`), this field contains the ID of that job.',
      ),
      'requestedState?': type(
        "'JOB_STATE_UNKNOWN' | 'JOB_STATE_STOPPED' | 'JOB_STATE_RUNNING' | 'JOB_STATE_DONE' | 'JOB_STATE_FAILED' | 'JOB_STATE_CANCELLED' | 'JOB_STATE_UPDATED' | 'JOB_STATE_DRAINING' | 'JOB_STATE_DRAINED' | 'JOB_STATE_PENDING' | 'JOB_STATE_CANCELLING' | 'JOB_STATE_QUEUED' | 'JOB_STATE_RESOURCE_CLEANING_UP'",
      ).describe(
        "The job's requested state. `UpdateJob` may be used to switch between the `JOB_STATE_STOPPED` and `JOB_STATE_RUNNING` states, by setting requested_state. `UpdateJob` may also be used to directly set a job's requested state to `JOB_STATE_CANCELLED` or `JOB_STATE_DONE`, irrevocably terminating the job if it has not already reached a terminal state.",
      ),
      'satisfiesPzs?': type('boolean').describe(
        'Reserved for future use. This field is set only in responses from the server; it is ignored if it is set in any requests.',
      ),
      'stageStates?': type(ExecutionStageStateSchema)
        .array()
        .describe(
          'This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
        ),
      'startTime?': type('string').describe(
        'The timestamp when the job was started (transitioned to JOB_STATE_PENDING). Flexible resource scheduling jobs are started with some delay after job creation, so start_time is unset before start and is updated when the job is started by the Cloud Dataflow service. For other jobs, start_time always equals to create_time and is immutable and set by the Cloud Dataflow service.',
      ),
      'steps?': type(StepSchema)
        .array()
        .describe(
          'Exactly one of step or steps_location should be specified. The top-level steps that constitute the entire job. Only retrieved with JOB_VIEW_ALL.',
        ),
      'stepsLocation?': type('string').describe(
        'The Cloud Storage location where the steps are stored.',
      ),
      'tempFiles?': type('string[]').describe(
        'A set of files the system should be aware of that are used for temporary storage. These temporary files will be removed on job completion. No duplicates are allowed. No file patterns are supported. The supported files are: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
      ),
      'transformNameMapping?': type({ '[string]': 'string' }).describe(
        'The map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
      ),
      'type?': type("'JOB_TYPE_UNKNOWN' | 'JOB_TYPE_BATCH' | 'JOB_TYPE_STREAMING'").describe(
        'The type of Cloud Dataflow job.',
      ),
    }),
  )
  .output(JobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugGetConfig = os
  .route({
    method: 'POST',
    path: '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/debug/getConfig',
    tags: ['projects'],
    description: 'Get encoded debug configuration for component. Not cacheable.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      location: type('string'),
      jobId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'componentId?': type('string').describe(
        'The internal component id for which debug configuration is requested.',
      ),
      'workerId?': type('string').describe('The worker id, i.e., VM hostname.'),
    }),
  )
  .output(GetDebugConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugSendCapture = os
  .route({
    method: 'POST',
    path: '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/debug/sendCapture',
    tags: ['projects'],
    description: 'Send encoded debug capture data for component.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      location: type('string'),
      jobId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'componentId?': type('string').describe(
        'The internal component id for which debug information is sent.',
      ),
      'data?': type('string').describe('The encoded debug information.'),
      'dataFormat?': type(
        "'DATA_FORMAT_UNSPECIFIED' | 'RAW' | 'JSON' | 'ZLIB' | 'BROTLI'",
      ).describe('Format for the data field above (id=5).'),
      'workerId?': type('string').describe('The worker id, i.e., VM hostname.'),
    }),
  )
  .output(SendDebugCaptureResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1b3ProjectsProjectIdLocationsLocationJobsJobIdExecutionDetails = os
  .route({
    method: 'GET',
    path: '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/executionDetails',
    tags: ['projects'],
    description:
      'Request detailed information about the execution status of the job. EXPERIMENTAL. This API is subject to change or removal without notice.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      location: type('string'),
      jobId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(JobExecutionDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMessages = os
  .route({
    method: 'GET',
    path: '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/messages',
    tags: ['projects'],
    description:
      'Request the job status. To request the status of a job, we recommend using `projects.locations.jobs.messages.list` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.messages.list` is not recommended, as you can only request the status of jobs that are running in `us-central1`.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      location: type('string'),
      jobId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'endTime?': type('string'),
      'minimumImportance?': type(
        "'JOB_MESSAGE_IMPORTANCE_UNKNOWN' | 'JOB_MESSAGE_DEBUG' | 'JOB_MESSAGE_DETAILED' | 'JOB_MESSAGE_BASIC' | 'JOB_MESSAGE_WARNING' | 'JOB_MESSAGE_ERROR'",
      ),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'startTime?': type('string'),
    }),
  )
  .output(ListJobMessagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMetrics = os
  .route({
    method: 'GET',
    path: '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/metrics',
    tags: ['projects'],
    description:
      'Request the job status. To request the status of a job, we recommend using `projects.locations.jobs.getMetrics` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.getMetrics` is not recommended, as you can only request the status of jobs that are running in `us-central1`.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      location: type('string'),
      jobId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'startTime?': type('string'),
    }),
  )
  .output(JobMetricsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshots = os
  .route({
    method: 'GET',
    path: '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/snapshots',
    tags: ['projects'],
    description: 'Lists snapshots.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      location: type('string'),
      jobId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(ListSnapshotsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1b3ProjectsProjectIdLocationsLocationJobsJobIdStagesStageIdExecutionDetails = os
  .route({
    method: 'GET',
    path: '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/stages/{stageId}/executionDetails',
    tags: ['projects'],
    description:
      'Request detailed information about the execution status of a stage of the job. EXPERIMENTAL. This API is subject to change or removal without notice.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      location: type('string'),
      jobId: type('string'),
      stageId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'endTime?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'startTime?': type('string'),
    }),
  )
  .output(StageExecutionDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsLease = os
  .route({
    method: 'POST',
    path: '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/workItems:lease',
    tags: ['projects'],
    description: 'Leases a dataflow WorkItem to run.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      location: type('string'),
      jobId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'currentWorkerTime?': type('string').describe('The current timestamp at the worker.'),
      'requestedLeaseDuration?': type('string').describe('The initial lease period.'),
      'unifiedWorkerRequest?': type({
        '[string]': type('unknown').describe(
          'Properties of the object. Contains field @type with type URL.',
        ),
      }).describe('Untranslated bag-of-bytes WorkRequest from UnifiedWorker.'),
      'workItemTypes?': type('string[]').describe('Filter for WorkItem type.'),
      'workerCapabilities?': type('string[]').describe(
        'Worker capabilities. WorkItems might be limited to workers with specific capabilities.',
      ),
      'workerId?': type('string').describe(
        'Identifies the worker leasing work -- typically the ID of the virtual machine running the worker.',
      ),
    }),
  )
  .output(LeaseWorkItemResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsReportStatus = os
  .route({
    method: 'POST',
    path: '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/workItems:reportStatus',
    tags: ['projects'],
    description: 'Reports the status of dataflow WorkItems leased by a worker.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      location: type('string'),
      jobId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'currentWorkerTime?': type('string').describe('The current timestamp at the worker.'),
      'unifiedWorkerRequest?': type({
        '[string]': type('unknown').describe(
          'Properties of the object. Contains field @type with type URL.',
        ),
      }).describe('Untranslated bag-of-bytes WorkProgressUpdateRequest from UnifiedWorker.'),
      'workItemStatuses?': type(WorkItemStatusSchema)
        .array()
        .describe(
          'The order is unimportant, except that the order of the WorkItemServiceState messages in the ReportWorkItemStatusResponse corresponds to the order of WorkItemStatus messages here.',
        ),
      'workerId?': type('string').describe(
        'The ID of the worker reporting the WorkItem status. If this does not match the ID of the worker which the Dataflow service believes currently has the lease on the WorkItem, the report will be dropped (with an error response).',
      ),
    }),
  )
  .output(ReportWorkItemStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshot = os
  .route({
    method: 'POST',
    path: '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}:snapshot',
    tags: ['projects'],
    description: 'Snapshot the state of a streaming job.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      location: type('string'),
      jobId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'description?': type('string').describe(
        'User specified description of the snapshot. Maybe empty.',
      ),
      'snapshotSources?': type('boolean').describe(
        'If true, perform snapshots for sources which support this.',
      ),
      'ttl?': type('string').describe('TTL for the snapshot.'),
    }),
  )
  .output(SnapshotSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1b3ProjectsProjectIdLocationsLocationSnapshots = os
  .route({
    method: 'GET',
    path: '/v1b3/projects/{projectId}/locations/{location}/snapshots',
    tags: ['projects'],
    description: 'Lists snapshots.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      location: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'jobId?': type('string'),
    }),
  )
  .output(ListSnapshotsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotId = os
  .route({
    method: 'GET',
    path: '/v1b3/projects/{projectId}/locations/{location}/snapshots/{snapshotId}',
    tags: ['projects'],
    description: 'Gets information about a snapshot.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      location: type('string'),
      snapshotId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(SnapshotSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotId = os
  .route({
    method: 'DELETE',
    path: '/v1b3/projects/{projectId}/locations/{location}/snapshots/{snapshotId}',
    tags: ['projects'],
    description: 'Deletes a snapshot.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      location: type('string'),
      snapshotId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(DeleteSnapshotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1b3ProjectsProjectIdLocationsLocationTemplates = os
  .route({
    method: 'POST',
    path: '/v1b3/projects/{projectId}/locations/{location}/templates',
    tags: ['projects'],
    description:
      'Creates a Cloud Dataflow job from a template. Do not enter confidential information when you supply string values using the API.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      location: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'environment?': RuntimeEnvironmentSchema,
      'gcsPath?': type('string').describe(
        'Required. A Cloud Storage path to the template from which to create the job. Must be a valid Cloud Storage URL, beginning with `gs://`.',
      ),
      'jobName?': type('string').describe('Required. The job name to use for the created job.'),
      'parameters?': type({ '[string]': 'string' }).describe(
        'The runtime parameters to pass to the job.',
      ),
    }),
  )
  .output(JobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1b3ProjectsProjectIdLocationsLocationTemplatesGet = os
  .route({
    method: 'GET',
    path: '/v1b3/projects/{projectId}/locations/{location}/templates:get',
    tags: ['projects'],
    description: 'Get the template associated with a template.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      location: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'gcsPath?': type('string'),
      'view?': type("'METADATA_ONLY'"),
    }),
  )
  .output(GetTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1b3ProjectsProjectIdLocationsLocationTemplatesLaunch = os
  .route({
    method: 'POST',
    path: '/v1b3/projects/{projectId}/locations/{location}/templates:launch',
    tags: ['projects'],
    description: 'Launch a template.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      location: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'dynamicTemplate.gcsPath?': type('string'),
      'dynamicTemplate.stagingLocation?': type('string'),
      'gcsPath?': type('string'),
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'environment?': RuntimeEnvironmentSchema,
      'jobName?': type('string').describe(
        'Required. The job name to use for the created job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
      ),
      'parameters?': type({ '[string]': 'string' }).describe(
        'The runtime parameters to pass to the job.',
      ),
      'transformNameMapping?': type({ '[string]': 'string' }).describe(
        'Only applicable when updating a pipeline. Map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
      ),
      'update?': type('boolean').describe(
        'If set, replace the existing pipeline with the name specified by jobName with this pipeline, preserving state.',
      ),
    }),
  )
  .output(LaunchTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1b3ProjectsProjectIdSnapshots = os
  .route({
    method: 'GET',
    path: '/v1b3/projects/{projectId}/snapshots',
    tags: ['projects'],
    description: 'Lists snapshots.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'jobId?': type('string'),
      'location?': type('string'),
    }),
  )
  .output(ListSnapshotsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1b3ProjectsProjectIdSnapshots = os
  .route({
    method: 'DELETE',
    path: '/v1b3/projects/{projectId}/snapshots',
    tags: ['projects'],
    description: 'Deletes a snapshot.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'location?': type('string'),
      'snapshotId?': type('string'),
    }),
  )
  .output(DeleteSnapshotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1b3ProjectsProjectIdSnapshotsSnapshotId = os
  .route({
    method: 'GET',
    path: '/v1b3/projects/{projectId}/snapshots/{snapshotId}',
    tags: ['projects'],
    description: 'Gets information about a snapshot.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      snapshotId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'location?': type('string'),
    }),
  )
  .output(SnapshotSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1b3ProjectsProjectIdTemplates = os
  .route({
    method: 'POST',
    path: '/v1b3/projects/{projectId}/templates',
    tags: ['projects'],
    description:
      'Creates a Cloud Dataflow job from a template. Do not enter confidential information when you supply string values using the API.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'environment?': RuntimeEnvironmentSchema,
      'gcsPath?': type('string').describe(
        'Required. A Cloud Storage path to the template from which to create the job. Must be a valid Cloud Storage URL, beginning with `gs://`.',
      ),
      'jobName?': type('string').describe('Required. The job name to use for the created job.'),
      'location?': type('string').describe(
        'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) to which to direct the request.',
      ),
      'parameters?': type({ '[string]': 'string' }).describe(
        'The runtime parameters to pass to the job.',
      ),
    }),
  )
  .output(JobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1b3ProjectsProjectIdTemplatesGet = os
  .route({
    method: 'GET',
    path: '/v1b3/projects/{projectId}/templates:get',
    tags: ['projects'],
    description: 'Get the template associated with a template.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'gcsPath?': type('string'),
      'location?': type('string'),
      'view?': type("'METADATA_ONLY'"),
    }),
  )
  .output(GetTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1b3ProjectsProjectIdTemplatesLaunch = os
  .route({
    method: 'POST',
    path: '/v1b3/projects/{projectId}/templates:launch',
    tags: ['projects'],
    description: 'Launch a template.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'dynamicTemplate.gcsPath?': type('string'),
      'dynamicTemplate.stagingLocation?': type('string'),
      'gcsPath?': type('string'),
      'location?': type('string'),
      'validateOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'environment?': RuntimeEnvironmentSchema,
      'jobName?': type('string').describe(
        'Required. The job name to use for the created job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
      ),
      'parameters?': type({ '[string]': 'string' }).describe(
        'The runtime parameters to pass to the job.',
      ),
      'transformNameMapping?': type({ '[string]': 'string' }).describe(
        'Only applicable when updating a pipeline. Map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
      ),
      'update?': type('boolean').describe(
        'If set, replace the existing pipeline with the name specified by jobName with this pipeline, preserving state.',
      ),
    }),
  )
  .output(LaunchTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
