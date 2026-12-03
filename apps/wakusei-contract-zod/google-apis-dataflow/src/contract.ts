import { oc } from '@orpc/contract'
import * as z from 'zod'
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
} from './components'

export const contract = {
  postV1b3ProjectsProjectIdWorkerMessages: oc
    .route({
      method: 'POST',
      path: '/v1b3/projects/{projectId}/WorkerMessages',
      tags: ['projects'],
      description: 'Send a worker_message to the service.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        location: z
          .string()
          .meta({
            description:
              'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the job.',
          })
          .exactOptional(),
        workerMessages: z
          .array(WorkerMessageSchema)
          .meta({ description: 'The WorkerMessages to send.' })
          .exactOptional(),
      }),
    )
    .output(SendWorkerMessagesResponseSchema),
  getV1b3ProjectsProjectIdJobs: oc
    .route({
      method: 'GET',
      path: '/v1b3/projects/{projectId}/jobs',
      tags: ['projects'],
      description:
        'List the jobs of a project. To list the jobs of a project in a region, we recommend using `projects.locations.jobs.list` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). To list the all jobs across all regions, use `projects.jobs.aggregated`. Using `projects.jobs.list` is not recommended, as you can only get the list of jobs that are running in `us-central1`.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.enum(['UNKNOWN', 'ALL', 'TERMINATED', 'ACTIVE']).exactOptional(),
        location: z.string().exactOptional(),
        name: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        view: z
          .enum(['JOB_VIEW_UNKNOWN', 'JOB_VIEW_SUMMARY', 'JOB_VIEW_ALL', 'JOB_VIEW_DESCRIPTION'])
          .exactOptional(),
      }),
    )
    .output(ListJobsResponseSchema),
  postV1b3ProjectsProjectIdJobs: oc
    .route({
      method: 'POST',
      path: '/v1b3/projects/{projectId}/jobs',
      tags: ['projects'],
      description:
        'Creates a Cloud Dataflow job. To create a job, we recommend using `projects.locations.jobs.create` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.create` is not recommended, as your job will always start in `us-central1`. Do not enter confidential information when you supply string values using the API.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        location: z.string().exactOptional(),
        replaceJobId: z.string().exactOptional(),
        view: z
          .enum(['JOB_VIEW_UNKNOWN', 'JOB_VIEW_SUMMARY', 'JOB_VIEW_ALL', 'JOB_VIEW_DESCRIPTION'])
          .exactOptional(),
        clientRequestId: z
          .string()
          .meta({
            description:
              "The client's unique identifier of the job, re-used across retried attempts. If this field is set, the service will ensure its uniqueness. The request to create a job will fail if the service has knowledge of a previously submitted job with the same client's ID and job name. The caller may use this field to ensure idempotence of job creation across retried attempts to create a job. By default, the field is empty and, in that case, the service ignores it.",
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'The timestamp when the job was initially created. Immutable and set by the Cloud Dataflow service.',
          })
          .exactOptional(),
        createdFromSnapshotId: z
          .string()
          .meta({
            description:
              "If this is specified, the job's initial state is populated from the given snapshot.",
          })
          .exactOptional(),
        currentState: z
          .enum([
            'JOB_STATE_UNKNOWN',
            'JOB_STATE_STOPPED',
            'JOB_STATE_RUNNING',
            'JOB_STATE_DONE',
            'JOB_STATE_FAILED',
            'JOB_STATE_CANCELLED',
            'JOB_STATE_UPDATED',
            'JOB_STATE_DRAINING',
            'JOB_STATE_DRAINED',
            'JOB_STATE_PENDING',
            'JOB_STATE_CANCELLING',
            'JOB_STATE_QUEUED',
            'JOB_STATE_RESOURCE_CLEANING_UP',
          ])
          .meta({
            description:
              'The current state of the job. Jobs are created in the `JOB_STATE_STOPPED` state unless otherwise specified. A job in the `JOB_STATE_RUNNING` state may asynchronously enter a terminal state. After a job has reached a terminal state, no further state updates may be made. This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
          })
          .exactOptional(),
        currentStateTime: z
          .string()
          .meta({ description: 'The timestamp associated with the current state.' })
          .exactOptional(),
        environment: EnvironmentSchema.exactOptional(),
        executionInfo: JobExecutionInfoSchema.exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The unique ID of this job. This field is set by the Cloud Dataflow service when the Job is created, and is immutable for the life of the job.',
          })
          .exactOptional(),
        jobMetadata: JobMetadataSchema.exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'User-defined labels for this job. The labels map can contain no more than 64 entries. Entries of the labels map are UTF8 strings that comply with the following restrictions: * Keys must conform to regexp: \\p{Ll}\\p{Lo}{0,62} * Values must conform to regexp: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} * Both keys and values are additionally constrained to be <= 128 bytes in size.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The user-specified Cloud Dataflow job name. Only one Job with a given name can exist in a project within one region at any given time. Jobs in different regions can have the same name. If a caller attempts to create a Job with the same name as an already-existing Job, the attempt returns the existing Job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
          })
          .exactOptional(),
        pipelineDescription: PipelineDescriptionSchema.exactOptional(),
        replacedByJobId: z
          .string()
          .meta({
            description:
              'If another job is an update of this job (and thus, this job is in `JOB_STATE_UPDATED`), this field contains the ID of that job.',
          })
          .exactOptional(),
        requestedState: z
          .enum([
            'JOB_STATE_UNKNOWN',
            'JOB_STATE_STOPPED',
            'JOB_STATE_RUNNING',
            'JOB_STATE_DONE',
            'JOB_STATE_FAILED',
            'JOB_STATE_CANCELLED',
            'JOB_STATE_UPDATED',
            'JOB_STATE_DRAINING',
            'JOB_STATE_DRAINED',
            'JOB_STATE_PENDING',
            'JOB_STATE_CANCELLING',
            'JOB_STATE_QUEUED',
            'JOB_STATE_RESOURCE_CLEANING_UP',
          ])
          .meta({
            description:
              "The job's requested state. `UpdateJob` may be used to switch between the `JOB_STATE_STOPPED` and `JOB_STATE_RUNNING` states, by setting requested_state. `UpdateJob` may also be used to directly set a job's requested state to `JOB_STATE_CANCELLED` or `JOB_STATE_DONE`, irrevocably terminating the job if it has not already reached a terminal state.",
          })
          .exactOptional(),
        satisfiesPzs: z
          .boolean()
          .meta({
            description:
              'Reserved for future use. This field is set only in responses from the server; it is ignored if it is set in any requests.',
          })
          .exactOptional(),
        stageStates: z
          .array(ExecutionStageStateSchema)
          .meta({
            description:
              'This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
          })
          .exactOptional(),
        startTime: z
          .string()
          .meta({
            description:
              'The timestamp when the job was started (transitioned to JOB_STATE_PENDING). Flexible resource scheduling jobs are started with some delay after job creation, so start_time is unset before start and is updated when the job is started by the Cloud Dataflow service. For other jobs, start_time always equals to create_time and is immutable and set by the Cloud Dataflow service.',
          })
          .exactOptional(),
        steps: z
          .array(StepSchema)
          .meta({
            description:
              'Exactly one of step or steps_location should be specified. The top-level steps that constitute the entire job. Only retrieved with JOB_VIEW_ALL.',
          })
          .exactOptional(),
        stepsLocation: z
          .string()
          .meta({ description: 'The Cloud Storage location where the steps are stored.' })
          .exactOptional(),
        tempFiles: z
          .array(z.string())
          .meta({
            description:
              'A set of files the system should be aware of that are used for temporary storage. These temporary files will be removed on job completion. No duplicates are allowed. No file patterns are supported. The supported files are: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
          })
          .exactOptional(),
        transformNameMapping: z
          .record(z.string(), z.string())
          .meta({
            description:
              'The map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
          })
          .exactOptional(),
        type: z
          .enum(['JOB_TYPE_UNKNOWN', 'JOB_TYPE_BATCH', 'JOB_TYPE_STREAMING'])
          .meta({ description: 'The type of Cloud Dataflow job.' })
          .exactOptional(),
      }),
    )
    .output(JobSchema),
  getV1b3ProjectsProjectIdJobsJobId: oc
    .route({
      method: 'GET',
      path: '/v1b3/projects/{projectId}/jobs/{jobId}',
      tags: ['projects'],
      description:
        'Gets the state of the specified Cloud Dataflow job. To get the state of a job, we recommend using `projects.locations.jobs.get` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.get` is not recommended, as you can only get the state of jobs that are running in `us-central1`.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        jobId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        location: z.string().exactOptional(),
        view: z
          .enum(['JOB_VIEW_UNKNOWN', 'JOB_VIEW_SUMMARY', 'JOB_VIEW_ALL', 'JOB_VIEW_DESCRIPTION'])
          .exactOptional(),
      }),
    )
    .output(JobSchema),
  putV1b3ProjectsProjectIdJobsJobId: oc
    .route({
      method: 'PUT',
      path: '/v1b3/projects/{projectId}/jobs/{jobId}',
      tags: ['projects'],
      description:
        'Updates the state of an existing Cloud Dataflow job. To update the state of an existing job, we recommend using `projects.locations.jobs.update` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.update` is not recommended, as you can only update the state of jobs that are running in `us-central1`.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        jobId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        location: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        clientRequestId: z
          .string()
          .meta({
            description:
              "The client's unique identifier of the job, re-used across retried attempts. If this field is set, the service will ensure its uniqueness. The request to create a job will fail if the service has knowledge of a previously submitted job with the same client's ID and job name. The caller may use this field to ensure idempotence of job creation across retried attempts to create a job. By default, the field is empty and, in that case, the service ignores it.",
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'The timestamp when the job was initially created. Immutable and set by the Cloud Dataflow service.',
          })
          .exactOptional(),
        createdFromSnapshotId: z
          .string()
          .meta({
            description:
              "If this is specified, the job's initial state is populated from the given snapshot.",
          })
          .exactOptional(),
        currentState: z
          .enum([
            'JOB_STATE_UNKNOWN',
            'JOB_STATE_STOPPED',
            'JOB_STATE_RUNNING',
            'JOB_STATE_DONE',
            'JOB_STATE_FAILED',
            'JOB_STATE_CANCELLED',
            'JOB_STATE_UPDATED',
            'JOB_STATE_DRAINING',
            'JOB_STATE_DRAINED',
            'JOB_STATE_PENDING',
            'JOB_STATE_CANCELLING',
            'JOB_STATE_QUEUED',
            'JOB_STATE_RESOURCE_CLEANING_UP',
          ])
          .meta({
            description:
              'The current state of the job. Jobs are created in the `JOB_STATE_STOPPED` state unless otherwise specified. A job in the `JOB_STATE_RUNNING` state may asynchronously enter a terminal state. After a job has reached a terminal state, no further state updates may be made. This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
          })
          .exactOptional(),
        currentStateTime: z
          .string()
          .meta({ description: 'The timestamp associated with the current state.' })
          .exactOptional(),
        environment: EnvironmentSchema.exactOptional(),
        executionInfo: JobExecutionInfoSchema.exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The unique ID of this job. This field is set by the Cloud Dataflow service when the Job is created, and is immutable for the life of the job.',
          })
          .exactOptional(),
        jobMetadata: JobMetadataSchema.exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'User-defined labels for this job. The labels map can contain no more than 64 entries. Entries of the labels map are UTF8 strings that comply with the following restrictions: * Keys must conform to regexp: \\p{Ll}\\p{Lo}{0,62} * Values must conform to regexp: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} * Both keys and values are additionally constrained to be <= 128 bytes in size.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The user-specified Cloud Dataflow job name. Only one Job with a given name can exist in a project within one region at any given time. Jobs in different regions can have the same name. If a caller attempts to create a Job with the same name as an already-existing Job, the attempt returns the existing Job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
          })
          .exactOptional(),
        pipelineDescription: PipelineDescriptionSchema.exactOptional(),
        replaceJobId: z
          .string()
          .meta({
            description:
              'If this job is an update of an existing job, this field is the job ID of the job it replaced. When sending a `CreateJobRequest`, you can update a job by specifying it here. The job named here is stopped, and its intermediate state is transferred to this job.',
          })
          .exactOptional(),
        replacedByJobId: z
          .string()
          .meta({
            description:
              'If another job is an update of this job (and thus, this job is in `JOB_STATE_UPDATED`), this field contains the ID of that job.',
          })
          .exactOptional(),
        requestedState: z
          .enum([
            'JOB_STATE_UNKNOWN',
            'JOB_STATE_STOPPED',
            'JOB_STATE_RUNNING',
            'JOB_STATE_DONE',
            'JOB_STATE_FAILED',
            'JOB_STATE_CANCELLED',
            'JOB_STATE_UPDATED',
            'JOB_STATE_DRAINING',
            'JOB_STATE_DRAINED',
            'JOB_STATE_PENDING',
            'JOB_STATE_CANCELLING',
            'JOB_STATE_QUEUED',
            'JOB_STATE_RESOURCE_CLEANING_UP',
          ])
          .meta({
            description:
              "The job's requested state. `UpdateJob` may be used to switch between the `JOB_STATE_STOPPED` and `JOB_STATE_RUNNING` states, by setting requested_state. `UpdateJob` may also be used to directly set a job's requested state to `JOB_STATE_CANCELLED` or `JOB_STATE_DONE`, irrevocably terminating the job if it has not already reached a terminal state.",
          })
          .exactOptional(),
        satisfiesPzs: z
          .boolean()
          .meta({
            description:
              'Reserved for future use. This field is set only in responses from the server; it is ignored if it is set in any requests.',
          })
          .exactOptional(),
        stageStates: z
          .array(ExecutionStageStateSchema)
          .meta({
            description:
              'This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
          })
          .exactOptional(),
        startTime: z
          .string()
          .meta({
            description:
              'The timestamp when the job was started (transitioned to JOB_STATE_PENDING). Flexible resource scheduling jobs are started with some delay after job creation, so start_time is unset before start and is updated when the job is started by the Cloud Dataflow service. For other jobs, start_time always equals to create_time and is immutable and set by the Cloud Dataflow service.',
          })
          .exactOptional(),
        steps: z
          .array(StepSchema)
          .meta({
            description:
              'Exactly one of step or steps_location should be specified. The top-level steps that constitute the entire job. Only retrieved with JOB_VIEW_ALL.',
          })
          .exactOptional(),
        stepsLocation: z
          .string()
          .meta({ description: 'The Cloud Storage location where the steps are stored.' })
          .exactOptional(),
        tempFiles: z
          .array(z.string())
          .meta({
            description:
              'A set of files the system should be aware of that are used for temporary storage. These temporary files will be removed on job completion. No duplicates are allowed. No file patterns are supported. The supported files are: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
          })
          .exactOptional(),
        transformNameMapping: z
          .record(z.string(), z.string())
          .meta({
            description:
              'The map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
          })
          .exactOptional(),
        type: z
          .enum(['JOB_TYPE_UNKNOWN', 'JOB_TYPE_BATCH', 'JOB_TYPE_STREAMING'])
          .meta({ description: 'The type of Cloud Dataflow job.' })
          .exactOptional(),
      }),
    )
    .output(JobSchema),
  postV1b3ProjectsProjectIdJobsJobIdDebugGetConfig: oc
    .route({
      method: 'POST',
      path: '/v1b3/projects/{projectId}/jobs/{jobId}/debug/getConfig',
      tags: ['projects'],
      description: 'Get encoded debug configuration for component. Not cacheable.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        jobId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        componentId: z
          .string()
          .meta({
            description: 'The internal component id for which debug configuration is requested.',
          })
          .exactOptional(),
        location: z
          .string()
          .meta({
            description:
              'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the job specified by job_id.',
          })
          .exactOptional(),
        workerId: z
          .string()
          .meta({ description: 'The worker id, i.e., VM hostname.' })
          .exactOptional(),
      }),
    )
    .output(GetDebugConfigResponseSchema),
  postV1b3ProjectsProjectIdJobsJobIdDebugSendCapture: oc
    .route({
      method: 'POST',
      path: '/v1b3/projects/{projectId}/jobs/{jobId}/debug/sendCapture',
      tags: ['projects'],
      description: 'Send encoded debug capture data for component.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        jobId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        componentId: z
          .string()
          .meta({ description: 'The internal component id for which debug information is sent.' })
          .exactOptional(),
        data: z.string().meta({ description: 'The encoded debug information.' }).exactOptional(),
        dataFormat: z
          .enum(['DATA_FORMAT_UNSPECIFIED', 'RAW', 'JSON', 'ZLIB', 'BROTLI'])
          .meta({ description: 'Format for the data field above (id=5).' })
          .exactOptional(),
        location: z
          .string()
          .meta({
            description:
              'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the job specified by job_id.',
          })
          .exactOptional(),
        workerId: z
          .string()
          .meta({ description: 'The worker id, i.e., VM hostname.' })
          .exactOptional(),
      }),
    )
    .output(SendDebugCaptureResponseSchema),
  getV1b3ProjectsProjectIdJobsJobIdMessages: oc
    .route({
      method: 'GET',
      path: '/v1b3/projects/{projectId}/jobs/{jobId}/messages',
      tags: ['projects'],
      description:
        'Request the job status. To request the status of a job, we recommend using `projects.locations.jobs.messages.list` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.messages.list` is not recommended, as you can only request the status of jobs that are running in `us-central1`.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        jobId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        endTime: z.string().exactOptional(),
        location: z.string().exactOptional(),
        minimumImportance: z
          .enum([
            'JOB_MESSAGE_IMPORTANCE_UNKNOWN',
            'JOB_MESSAGE_DEBUG',
            'JOB_MESSAGE_DETAILED',
            'JOB_MESSAGE_BASIC',
            'JOB_MESSAGE_WARNING',
            'JOB_MESSAGE_ERROR',
          ])
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        startTime: z.string().exactOptional(),
      }),
    )
    .output(ListJobMessagesResponseSchema),
  getV1b3ProjectsProjectIdJobsJobIdMetrics: oc
    .route({
      method: 'GET',
      path: '/v1b3/projects/{projectId}/jobs/{jobId}/metrics',
      tags: ['projects'],
      description:
        'Request the job status. To request the status of a job, we recommend using `projects.locations.jobs.getMetrics` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.getMetrics` is not recommended, as you can only request the status of jobs that are running in `us-central1`.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        jobId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        location: z.string().exactOptional(),
        startTime: z.string().exactOptional(),
      }),
    )
    .output(JobMetricsSchema),
  postV1b3ProjectsProjectIdJobsJobIdWorkItemsLease: oc
    .route({
      method: 'POST',
      path: '/v1b3/projects/{projectId}/jobs/{jobId}/workItems:lease',
      tags: ['projects'],
      description: 'Leases a dataflow WorkItem to run.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        jobId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        currentWorkerTime: z
          .string()
          .meta({ description: 'The current timestamp at the worker.' })
          .exactOptional(),
        location: z
          .string()
          .meta({
            description:
              "The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the WorkItem's job.",
          })
          .exactOptional(),
        requestedLeaseDuration: z
          .string()
          .meta({ description: 'The initial lease period.' })
          .exactOptional(),
        unifiedWorkerRequest: z
          .record(
            z.string(),
            z
              .any()
              .meta({
                description: 'Properties of the object. Contains field @type with type URL.',
              }),
          )
          .meta({ description: 'Untranslated bag-of-bytes WorkRequest from UnifiedWorker.' })
          .exactOptional(),
        workItemTypes: z
          .array(z.string())
          .meta({ description: 'Filter for WorkItem type.' })
          .exactOptional(),
        workerCapabilities: z
          .array(z.string())
          .meta({
            description:
              'Worker capabilities. WorkItems might be limited to workers with specific capabilities.',
          })
          .exactOptional(),
        workerId: z
          .string()
          .meta({
            description:
              'Identifies the worker leasing work -- typically the ID of the virtual machine running the worker.',
          })
          .exactOptional(),
      }),
    )
    .output(LeaseWorkItemResponseSchema),
  postV1b3ProjectsProjectIdJobsJobIdWorkItemsReportStatus: oc
    .route({
      method: 'POST',
      path: '/v1b3/projects/{projectId}/jobs/{jobId}/workItems:reportStatus',
      tags: ['projects'],
      description: 'Reports the status of dataflow WorkItems leased by a worker.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        jobId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        currentWorkerTime: z
          .string()
          .meta({ description: 'The current timestamp at the worker.' })
          .exactOptional(),
        location: z
          .string()
          .meta({
            description:
              "The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the WorkItem's job.",
          })
          .exactOptional(),
        unifiedWorkerRequest: z
          .record(
            z.string(),
            z
              .any()
              .meta({
                description: 'Properties of the object. Contains field @type with type URL.',
              }),
          )
          .meta({
            description: 'Untranslated bag-of-bytes WorkProgressUpdateRequest from UnifiedWorker.',
          })
          .exactOptional(),
        workItemStatuses: z
          .array(WorkItemStatusSchema)
          .meta({
            description:
              'The order is unimportant, except that the order of the WorkItemServiceState messages in the ReportWorkItemStatusResponse corresponds to the order of WorkItemStatus messages here.',
          })
          .exactOptional(),
        workerId: z
          .string()
          .meta({
            description:
              'The ID of the worker reporting the WorkItem status. If this does not match the ID of the worker which the Dataflow service believes currently has the lease on the WorkItem, the report will be dropped (with an error response).',
          })
          .exactOptional(),
      }),
    )
    .output(ReportWorkItemStatusResponseSchema),
  postV1b3ProjectsProjectIdJobsJobIdSnapshot: oc
    .route({
      method: 'POST',
      path: '/v1b3/projects/{projectId}/jobs/{jobId}:snapshot',
      tags: ['projects'],
      description: 'Snapshot the state of a streaming job.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        jobId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        description: z
          .string()
          .meta({ description: 'User specified description of the snapshot. Maybe empty.' })
          .exactOptional(),
        location: z
          .string()
          .meta({ description: 'The location that contains this job.' })
          .exactOptional(),
        snapshotSources: z
          .boolean()
          .meta({ description: 'If true, perform snapshots for sources which support this.' })
          .exactOptional(),
        ttl: z.string().meta({ description: 'TTL for the snapshot.' }).exactOptional(),
      }),
    )
    .output(SnapshotSchema),
  getV1b3ProjectsProjectIdJobsAggregated: oc
    .route({
      method: 'GET',
      path: '/v1b3/projects/{projectId}/jobs:aggregated',
      tags: ['projects'],
      description: 'List the jobs of a project across all regions.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.enum(['UNKNOWN', 'ALL', 'TERMINATED', 'ACTIVE']).exactOptional(),
        location: z.string().exactOptional(),
        name: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        view: z
          .enum(['JOB_VIEW_UNKNOWN', 'JOB_VIEW_SUMMARY', 'JOB_VIEW_ALL', 'JOB_VIEW_DESCRIPTION'])
          .exactOptional(),
      }),
    )
    .output(ListJobsResponseSchema),
  postV1b3ProjectsProjectIdLocationsLocationWorkerMessages: oc
    .route({
      method: 'POST',
      path: '/v1b3/projects/{projectId}/locations/{location}/WorkerMessages',
      tags: ['projects'],
      description: 'Send a worker_message to the service.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        location: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        workerMessages: z
          .array(WorkerMessageSchema)
          .meta({ description: 'The WorkerMessages to send.' })
          .exactOptional(),
      }),
    )
    .output(SendWorkerMessagesResponseSchema),
  postV1b3ProjectsProjectIdLocationsLocationFlexTemplatesLaunch: oc
    .route({
      method: 'POST',
      path: '/v1b3/projects/{projectId}/locations/{location}/flexTemplates:launch',
      tags: ['projects'],
      description: 'Launch a job with a FlexTemplate.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        location: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        launchParameter: LaunchFlexTemplateParameterSchema.exactOptional(),
        validateOnly: z
          .boolean()
          .meta({
            description:
              'If true, the request is validated but not actually executed. Defaults to false.',
          })
          .exactOptional(),
      }),
    )
    .output(LaunchFlexTemplateResponseSchema),
  getV1b3ProjectsProjectIdLocationsLocationJobs: oc
    .route({
      method: 'GET',
      path: '/v1b3/projects/{projectId}/locations/{location}/jobs',
      tags: ['projects'],
      description:
        'List the jobs of a project. To list the jobs of a project in a region, we recommend using `projects.locations.jobs.list` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). To list the all jobs across all regions, use `projects.jobs.aggregated`. Using `projects.jobs.list` is not recommended, as you can only get the list of jobs that are running in `us-central1`.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        location: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.enum(['UNKNOWN', 'ALL', 'TERMINATED', 'ACTIVE']).exactOptional(),
        name: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        view: z
          .enum(['JOB_VIEW_UNKNOWN', 'JOB_VIEW_SUMMARY', 'JOB_VIEW_ALL', 'JOB_VIEW_DESCRIPTION'])
          .exactOptional(),
      }),
    )
    .output(ListJobsResponseSchema),
  postV1b3ProjectsProjectIdLocationsLocationJobs: oc
    .route({
      method: 'POST',
      path: '/v1b3/projects/{projectId}/locations/{location}/jobs',
      tags: ['projects'],
      description:
        'Creates a Cloud Dataflow job. To create a job, we recommend using `projects.locations.jobs.create` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.create` is not recommended, as your job will always start in `us-central1`. Do not enter confidential information when you supply string values using the API.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        location: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        replaceJobId: z.string().exactOptional(),
        view: z
          .enum(['JOB_VIEW_UNKNOWN', 'JOB_VIEW_SUMMARY', 'JOB_VIEW_ALL', 'JOB_VIEW_DESCRIPTION'])
          .exactOptional(),
        clientRequestId: z
          .string()
          .meta({
            description:
              "The client's unique identifier of the job, re-used across retried attempts. If this field is set, the service will ensure its uniqueness. The request to create a job will fail if the service has knowledge of a previously submitted job with the same client's ID and job name. The caller may use this field to ensure idempotence of job creation across retried attempts to create a job. By default, the field is empty and, in that case, the service ignores it.",
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'The timestamp when the job was initially created. Immutable and set by the Cloud Dataflow service.',
          })
          .exactOptional(),
        createdFromSnapshotId: z
          .string()
          .meta({
            description:
              "If this is specified, the job's initial state is populated from the given snapshot.",
          })
          .exactOptional(),
        currentState: z
          .enum([
            'JOB_STATE_UNKNOWN',
            'JOB_STATE_STOPPED',
            'JOB_STATE_RUNNING',
            'JOB_STATE_DONE',
            'JOB_STATE_FAILED',
            'JOB_STATE_CANCELLED',
            'JOB_STATE_UPDATED',
            'JOB_STATE_DRAINING',
            'JOB_STATE_DRAINED',
            'JOB_STATE_PENDING',
            'JOB_STATE_CANCELLING',
            'JOB_STATE_QUEUED',
            'JOB_STATE_RESOURCE_CLEANING_UP',
          ])
          .meta({
            description:
              'The current state of the job. Jobs are created in the `JOB_STATE_STOPPED` state unless otherwise specified. A job in the `JOB_STATE_RUNNING` state may asynchronously enter a terminal state. After a job has reached a terminal state, no further state updates may be made. This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
          })
          .exactOptional(),
        currentStateTime: z
          .string()
          .meta({ description: 'The timestamp associated with the current state.' })
          .exactOptional(),
        environment: EnvironmentSchema.exactOptional(),
        executionInfo: JobExecutionInfoSchema.exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The unique ID of this job. This field is set by the Cloud Dataflow service when the Job is created, and is immutable for the life of the job.',
          })
          .exactOptional(),
        jobMetadata: JobMetadataSchema.exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'User-defined labels for this job. The labels map can contain no more than 64 entries. Entries of the labels map are UTF8 strings that comply with the following restrictions: * Keys must conform to regexp: \\p{Ll}\\p{Lo}{0,62} * Values must conform to regexp: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} * Both keys and values are additionally constrained to be <= 128 bytes in size.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The user-specified Cloud Dataflow job name. Only one Job with a given name can exist in a project within one region at any given time. Jobs in different regions can have the same name. If a caller attempts to create a Job with the same name as an already-existing Job, the attempt returns the existing Job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
          })
          .exactOptional(),
        pipelineDescription: PipelineDescriptionSchema.exactOptional(),
        replacedByJobId: z
          .string()
          .meta({
            description:
              'If another job is an update of this job (and thus, this job is in `JOB_STATE_UPDATED`), this field contains the ID of that job.',
          })
          .exactOptional(),
        requestedState: z
          .enum([
            'JOB_STATE_UNKNOWN',
            'JOB_STATE_STOPPED',
            'JOB_STATE_RUNNING',
            'JOB_STATE_DONE',
            'JOB_STATE_FAILED',
            'JOB_STATE_CANCELLED',
            'JOB_STATE_UPDATED',
            'JOB_STATE_DRAINING',
            'JOB_STATE_DRAINED',
            'JOB_STATE_PENDING',
            'JOB_STATE_CANCELLING',
            'JOB_STATE_QUEUED',
            'JOB_STATE_RESOURCE_CLEANING_UP',
          ])
          .meta({
            description:
              "The job's requested state. `UpdateJob` may be used to switch between the `JOB_STATE_STOPPED` and `JOB_STATE_RUNNING` states, by setting requested_state. `UpdateJob` may also be used to directly set a job's requested state to `JOB_STATE_CANCELLED` or `JOB_STATE_DONE`, irrevocably terminating the job if it has not already reached a terminal state.",
          })
          .exactOptional(),
        satisfiesPzs: z
          .boolean()
          .meta({
            description:
              'Reserved for future use. This field is set only in responses from the server; it is ignored if it is set in any requests.',
          })
          .exactOptional(),
        stageStates: z
          .array(ExecutionStageStateSchema)
          .meta({
            description:
              'This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
          })
          .exactOptional(),
        startTime: z
          .string()
          .meta({
            description:
              'The timestamp when the job was started (transitioned to JOB_STATE_PENDING). Flexible resource scheduling jobs are started with some delay after job creation, so start_time is unset before start and is updated when the job is started by the Cloud Dataflow service. For other jobs, start_time always equals to create_time and is immutable and set by the Cloud Dataflow service.',
          })
          .exactOptional(),
        steps: z
          .array(StepSchema)
          .meta({
            description:
              'Exactly one of step or steps_location should be specified. The top-level steps that constitute the entire job. Only retrieved with JOB_VIEW_ALL.',
          })
          .exactOptional(),
        stepsLocation: z
          .string()
          .meta({ description: 'The Cloud Storage location where the steps are stored.' })
          .exactOptional(),
        tempFiles: z
          .array(z.string())
          .meta({
            description:
              'A set of files the system should be aware of that are used for temporary storage. These temporary files will be removed on job completion. No duplicates are allowed. No file patterns are supported. The supported files are: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
          })
          .exactOptional(),
        transformNameMapping: z
          .record(z.string(), z.string())
          .meta({
            description:
              'The map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
          })
          .exactOptional(),
        type: z
          .enum(['JOB_TYPE_UNKNOWN', 'JOB_TYPE_BATCH', 'JOB_TYPE_STREAMING'])
          .meta({ description: 'The type of Cloud Dataflow job.' })
          .exactOptional(),
      }),
    )
    .output(JobSchema),
  getV1b3ProjectsProjectIdLocationsLocationJobsJobId: oc
    .route({
      method: 'GET',
      path: '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}',
      tags: ['projects'],
      description:
        'Gets the state of the specified Cloud Dataflow job. To get the state of a job, we recommend using `projects.locations.jobs.get` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.get` is not recommended, as you can only get the state of jobs that are running in `us-central1`.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        location: z.string(),
        jobId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        view: z
          .enum(['JOB_VIEW_UNKNOWN', 'JOB_VIEW_SUMMARY', 'JOB_VIEW_ALL', 'JOB_VIEW_DESCRIPTION'])
          .exactOptional(),
      }),
    )
    .output(JobSchema),
  putV1b3ProjectsProjectIdLocationsLocationJobsJobId: oc
    .route({
      method: 'PUT',
      path: '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}',
      tags: ['projects'],
      description:
        'Updates the state of an existing Cloud Dataflow job. To update the state of an existing job, we recommend using `projects.locations.jobs.update` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.update` is not recommended, as you can only update the state of jobs that are running in `us-central1`.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        location: z.string(),
        jobId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        clientRequestId: z
          .string()
          .meta({
            description:
              "The client's unique identifier of the job, re-used across retried attempts. If this field is set, the service will ensure its uniqueness. The request to create a job will fail if the service has knowledge of a previously submitted job with the same client's ID and job name. The caller may use this field to ensure idempotence of job creation across retried attempts to create a job. By default, the field is empty and, in that case, the service ignores it.",
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'The timestamp when the job was initially created. Immutable and set by the Cloud Dataflow service.',
          })
          .exactOptional(),
        createdFromSnapshotId: z
          .string()
          .meta({
            description:
              "If this is specified, the job's initial state is populated from the given snapshot.",
          })
          .exactOptional(),
        currentState: z
          .enum([
            'JOB_STATE_UNKNOWN',
            'JOB_STATE_STOPPED',
            'JOB_STATE_RUNNING',
            'JOB_STATE_DONE',
            'JOB_STATE_FAILED',
            'JOB_STATE_CANCELLED',
            'JOB_STATE_UPDATED',
            'JOB_STATE_DRAINING',
            'JOB_STATE_DRAINED',
            'JOB_STATE_PENDING',
            'JOB_STATE_CANCELLING',
            'JOB_STATE_QUEUED',
            'JOB_STATE_RESOURCE_CLEANING_UP',
          ])
          .meta({
            description:
              'The current state of the job. Jobs are created in the `JOB_STATE_STOPPED` state unless otherwise specified. A job in the `JOB_STATE_RUNNING` state may asynchronously enter a terminal state. After a job has reached a terminal state, no further state updates may be made. This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
          })
          .exactOptional(),
        currentStateTime: z
          .string()
          .meta({ description: 'The timestamp associated with the current state.' })
          .exactOptional(),
        environment: EnvironmentSchema.exactOptional(),
        executionInfo: JobExecutionInfoSchema.exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'The unique ID of this job. This field is set by the Cloud Dataflow service when the Job is created, and is immutable for the life of the job.',
          })
          .exactOptional(),
        jobMetadata: JobMetadataSchema.exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'User-defined labels for this job. The labels map can contain no more than 64 entries. Entries of the labels map are UTF8 strings that comply with the following restrictions: * Keys must conform to regexp: \\p{Ll}\\p{Lo}{0,62} * Values must conform to regexp: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} * Both keys and values are additionally constrained to be <= 128 bytes in size.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The user-specified Cloud Dataflow job name. Only one Job with a given name can exist in a project within one region at any given time. Jobs in different regions can have the same name. If a caller attempts to create a Job with the same name as an already-existing Job, the attempt returns the existing Job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
          })
          .exactOptional(),
        pipelineDescription: PipelineDescriptionSchema.exactOptional(),
        replaceJobId: z
          .string()
          .meta({
            description:
              'If this job is an update of an existing job, this field is the job ID of the job it replaced. When sending a `CreateJobRequest`, you can update a job by specifying it here. The job named here is stopped, and its intermediate state is transferred to this job.',
          })
          .exactOptional(),
        replacedByJobId: z
          .string()
          .meta({
            description:
              'If another job is an update of this job (and thus, this job is in `JOB_STATE_UPDATED`), this field contains the ID of that job.',
          })
          .exactOptional(),
        requestedState: z
          .enum([
            'JOB_STATE_UNKNOWN',
            'JOB_STATE_STOPPED',
            'JOB_STATE_RUNNING',
            'JOB_STATE_DONE',
            'JOB_STATE_FAILED',
            'JOB_STATE_CANCELLED',
            'JOB_STATE_UPDATED',
            'JOB_STATE_DRAINING',
            'JOB_STATE_DRAINED',
            'JOB_STATE_PENDING',
            'JOB_STATE_CANCELLING',
            'JOB_STATE_QUEUED',
            'JOB_STATE_RESOURCE_CLEANING_UP',
          ])
          .meta({
            description:
              "The job's requested state. `UpdateJob` may be used to switch between the `JOB_STATE_STOPPED` and `JOB_STATE_RUNNING` states, by setting requested_state. `UpdateJob` may also be used to directly set a job's requested state to `JOB_STATE_CANCELLED` or `JOB_STATE_DONE`, irrevocably terminating the job if it has not already reached a terminal state.",
          })
          .exactOptional(),
        satisfiesPzs: z
          .boolean()
          .meta({
            description:
              'Reserved for future use. This field is set only in responses from the server; it is ignored if it is set in any requests.',
          })
          .exactOptional(),
        stageStates: z
          .array(ExecutionStageStateSchema)
          .meta({
            description:
              'This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
          })
          .exactOptional(),
        startTime: z
          .string()
          .meta({
            description:
              'The timestamp when the job was started (transitioned to JOB_STATE_PENDING). Flexible resource scheduling jobs are started with some delay after job creation, so start_time is unset before start and is updated when the job is started by the Cloud Dataflow service. For other jobs, start_time always equals to create_time and is immutable and set by the Cloud Dataflow service.',
          })
          .exactOptional(),
        steps: z
          .array(StepSchema)
          .meta({
            description:
              'Exactly one of step or steps_location should be specified. The top-level steps that constitute the entire job. Only retrieved with JOB_VIEW_ALL.',
          })
          .exactOptional(),
        stepsLocation: z
          .string()
          .meta({ description: 'The Cloud Storage location where the steps are stored.' })
          .exactOptional(),
        tempFiles: z
          .array(z.string())
          .meta({
            description:
              'A set of files the system should be aware of that are used for temporary storage. These temporary files will be removed on job completion. No duplicates are allowed. No file patterns are supported. The supported files are: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
          })
          .exactOptional(),
        transformNameMapping: z
          .record(z.string(), z.string())
          .meta({
            description:
              'The map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
          })
          .exactOptional(),
        type: z
          .enum(['JOB_TYPE_UNKNOWN', 'JOB_TYPE_BATCH', 'JOB_TYPE_STREAMING'])
          .meta({ description: 'The type of Cloud Dataflow job.' })
          .exactOptional(),
      }),
    )
    .output(JobSchema),
  postV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugGetConfig: oc
    .route({
      method: 'POST',
      path: '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/debug/getConfig',
      tags: ['projects'],
      description: 'Get encoded debug configuration for component. Not cacheable.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        location: z.string(),
        jobId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        componentId: z
          .string()
          .meta({
            description: 'The internal component id for which debug configuration is requested.',
          })
          .exactOptional(),
        workerId: z
          .string()
          .meta({ description: 'The worker id, i.e., VM hostname.' })
          .exactOptional(),
      }),
    )
    .output(GetDebugConfigResponseSchema),
  postV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugSendCapture: oc
    .route({
      method: 'POST',
      path: '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/debug/sendCapture',
      tags: ['projects'],
      description: 'Send encoded debug capture data for component.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        location: z.string(),
        jobId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        componentId: z
          .string()
          .meta({ description: 'The internal component id for which debug information is sent.' })
          .exactOptional(),
        data: z.string().meta({ description: 'The encoded debug information.' }).exactOptional(),
        dataFormat: z
          .enum(['DATA_FORMAT_UNSPECIFIED', 'RAW', 'JSON', 'ZLIB', 'BROTLI'])
          .meta({ description: 'Format for the data field above (id=5).' })
          .exactOptional(),
        workerId: z
          .string()
          .meta({ description: 'The worker id, i.e., VM hostname.' })
          .exactOptional(),
      }),
    )
    .output(SendDebugCaptureResponseSchema),
  getV1b3ProjectsProjectIdLocationsLocationJobsJobIdExecutionDetails: oc
    .route({
      method: 'GET',
      path: '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/executionDetails',
      tags: ['projects'],
      description:
        'Request detailed information about the execution status of the job. EXPERIMENTAL. This API is subject to change or removal without notice.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        location: z.string(),
        jobId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(JobExecutionDetailsSchema),
  getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMessages: oc
    .route({
      method: 'GET',
      path: '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/messages',
      tags: ['projects'],
      description:
        'Request the job status. To request the status of a job, we recommend using `projects.locations.jobs.messages.list` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.messages.list` is not recommended, as you can only request the status of jobs that are running in `us-central1`.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        location: z.string(),
        jobId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        endTime: z.string().exactOptional(),
        minimumImportance: z
          .enum([
            'JOB_MESSAGE_IMPORTANCE_UNKNOWN',
            'JOB_MESSAGE_DEBUG',
            'JOB_MESSAGE_DETAILED',
            'JOB_MESSAGE_BASIC',
            'JOB_MESSAGE_WARNING',
            'JOB_MESSAGE_ERROR',
          ])
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        startTime: z.string().exactOptional(),
      }),
    )
    .output(ListJobMessagesResponseSchema),
  getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMetrics: oc
    .route({
      method: 'GET',
      path: '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/metrics',
      tags: ['projects'],
      description:
        'Request the job status. To request the status of a job, we recommend using `projects.locations.jobs.getMetrics` with a [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints). Using `projects.jobs.getMetrics` is not recommended, as you can only request the status of jobs that are running in `us-central1`.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        location: z.string(),
        jobId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        startTime: z.string().exactOptional(),
      }),
    )
    .output(JobMetricsSchema),
  getV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshots: oc
    .route({
      method: 'GET',
      path: '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/snapshots',
      tags: ['projects'],
      description: 'Lists snapshots.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        location: z.string(),
        jobId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(ListSnapshotsResponseSchema),
  getV1b3ProjectsProjectIdLocationsLocationJobsJobIdStagesStageIdExecutionDetails: oc
    .route({
      method: 'GET',
      path: '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/stages/{stageId}/executionDetails',
      tags: ['projects'],
      description:
        'Request detailed information about the execution status of a stage of the job. EXPERIMENTAL. This API is subject to change or removal without notice.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        location: z.string(),
        jobId: z.string(),
        stageId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        endTime: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        startTime: z.string().exactOptional(),
      }),
    )
    .output(StageExecutionDetailsSchema),
  postV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsLease: oc
    .route({
      method: 'POST',
      path: '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/workItems:lease',
      tags: ['projects'],
      description: 'Leases a dataflow WorkItem to run.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        location: z.string(),
        jobId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        currentWorkerTime: z
          .string()
          .meta({ description: 'The current timestamp at the worker.' })
          .exactOptional(),
        requestedLeaseDuration: z
          .string()
          .meta({ description: 'The initial lease period.' })
          .exactOptional(),
        unifiedWorkerRequest: z
          .record(
            z.string(),
            z
              .any()
              .meta({
                description: 'Properties of the object. Contains field @type with type URL.',
              }),
          )
          .meta({ description: 'Untranslated bag-of-bytes WorkRequest from UnifiedWorker.' })
          .exactOptional(),
        workItemTypes: z
          .array(z.string())
          .meta({ description: 'Filter for WorkItem type.' })
          .exactOptional(),
        workerCapabilities: z
          .array(z.string())
          .meta({
            description:
              'Worker capabilities. WorkItems might be limited to workers with specific capabilities.',
          })
          .exactOptional(),
        workerId: z
          .string()
          .meta({
            description:
              'Identifies the worker leasing work -- typically the ID of the virtual machine running the worker.',
          })
          .exactOptional(),
      }),
    )
    .output(LeaseWorkItemResponseSchema),
  postV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsReportStatus: oc
    .route({
      method: 'POST',
      path: '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}/workItems:reportStatus',
      tags: ['projects'],
      description: 'Reports the status of dataflow WorkItems leased by a worker.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        location: z.string(),
        jobId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        currentWorkerTime: z
          .string()
          .meta({ description: 'The current timestamp at the worker.' })
          .exactOptional(),
        unifiedWorkerRequest: z
          .record(
            z.string(),
            z
              .any()
              .meta({
                description: 'Properties of the object. Contains field @type with type URL.',
              }),
          )
          .meta({
            description: 'Untranslated bag-of-bytes WorkProgressUpdateRequest from UnifiedWorker.',
          })
          .exactOptional(),
        workItemStatuses: z
          .array(WorkItemStatusSchema)
          .meta({
            description:
              'The order is unimportant, except that the order of the WorkItemServiceState messages in the ReportWorkItemStatusResponse corresponds to the order of WorkItemStatus messages here.',
          })
          .exactOptional(),
        workerId: z
          .string()
          .meta({
            description:
              'The ID of the worker reporting the WorkItem status. If this does not match the ID of the worker which the Dataflow service believes currently has the lease on the WorkItem, the report will be dropped (with an error response).',
          })
          .exactOptional(),
      }),
    )
    .output(ReportWorkItemStatusResponseSchema),
  postV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshot: oc
    .route({
      method: 'POST',
      path: '/v1b3/projects/{projectId}/locations/{location}/jobs/{jobId}:snapshot',
      tags: ['projects'],
      description: 'Snapshot the state of a streaming job.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        location: z.string(),
        jobId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        description: z
          .string()
          .meta({ description: 'User specified description of the snapshot. Maybe empty.' })
          .exactOptional(),
        snapshotSources: z
          .boolean()
          .meta({ description: 'If true, perform snapshots for sources which support this.' })
          .exactOptional(),
        ttl: z.string().meta({ description: 'TTL for the snapshot.' }).exactOptional(),
      }),
    )
    .output(SnapshotSchema),
  getV1b3ProjectsProjectIdLocationsLocationSnapshots: oc
    .route({
      method: 'GET',
      path: '/v1b3/projects/{projectId}/locations/{location}/snapshots',
      tags: ['projects'],
      description: 'Lists snapshots.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        location: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        jobId: z.string().exactOptional(),
      }),
    )
    .output(ListSnapshotsResponseSchema),
  getV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotId: oc
    .route({
      method: 'GET',
      path: '/v1b3/projects/{projectId}/locations/{location}/snapshots/{snapshotId}',
      tags: ['projects'],
      description: 'Gets information about a snapshot.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        location: z.string(),
        snapshotId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(SnapshotSchema),
  deleteV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotId: oc
    .route({
      method: 'DELETE',
      path: '/v1b3/projects/{projectId}/locations/{location}/snapshots/{snapshotId}',
      tags: ['projects'],
      description: 'Deletes a snapshot.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        location: z.string(),
        snapshotId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(DeleteSnapshotResponseSchema),
  postV1b3ProjectsProjectIdLocationsLocationTemplates: oc
    .route({
      method: 'POST',
      path: '/v1b3/projects/{projectId}/locations/{location}/templates',
      tags: ['projects'],
      description:
        'Creates a Cloud Dataflow job from a template. Do not enter confidential information when you supply string values using the API.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        location: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        environment: RuntimeEnvironmentSchema.exactOptional(),
        gcsPath: z
          .string()
          .meta({
            description:
              'Required. A Cloud Storage path to the template from which to create the job. Must be a valid Cloud Storage URL, beginning with `gs://`.',
          })
          .exactOptional(),
        jobName: z
          .string()
          .meta({ description: 'Required. The job name to use for the created job.' })
          .exactOptional(),
        parameters: z
          .record(z.string(), z.string())
          .meta({ description: 'The runtime parameters to pass to the job.' })
          .exactOptional(),
      }),
    )
    .output(JobSchema),
  getV1b3ProjectsProjectIdLocationsLocationTemplatesGet: oc
    .route({
      method: 'GET',
      path: '/v1b3/projects/{projectId}/locations/{location}/templates:get',
      tags: ['projects'],
      description: 'Get the template associated with a template.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        location: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        gcsPath: z.string().exactOptional(),
        view: z.literal('METADATA_ONLY').exactOptional(),
      }),
    )
    .output(GetTemplateResponseSchema),
  postV1b3ProjectsProjectIdLocationsLocationTemplatesLaunch: oc
    .route({
      method: 'POST',
      path: '/v1b3/projects/{projectId}/locations/{location}/templates:launch',
      tags: ['projects'],
      description: 'Launch a template.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        location: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'dynamicTemplate.gcsPath': z.string().exactOptional(),
        'dynamicTemplate.stagingLocation': z.string().exactOptional(),
        gcsPath: z.string().exactOptional(),
        validateOnly: z.stringbool().exactOptional(),
        environment: RuntimeEnvironmentSchema.exactOptional(),
        jobName: z
          .string()
          .meta({
            description:
              'Required. The job name to use for the created job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
          })
          .exactOptional(),
        parameters: z
          .record(z.string(), z.string())
          .meta({ description: 'The runtime parameters to pass to the job.' })
          .exactOptional(),
        transformNameMapping: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Only applicable when updating a pipeline. Map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
          })
          .exactOptional(),
        update: z
          .boolean()
          .meta({
            description:
              'If set, replace the existing pipeline with the name specified by jobName with this pipeline, preserving state.',
          })
          .exactOptional(),
      }),
    )
    .output(LaunchTemplateResponseSchema),
  getV1b3ProjectsProjectIdSnapshots: oc
    .route({
      method: 'GET',
      path: '/v1b3/projects/{projectId}/snapshots',
      tags: ['projects'],
      description: 'Lists snapshots.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        jobId: z.string().exactOptional(),
        location: z.string().exactOptional(),
      }),
    )
    .output(ListSnapshotsResponseSchema),
  deleteV1b3ProjectsProjectIdSnapshots: oc
    .route({
      method: 'DELETE',
      path: '/v1b3/projects/{projectId}/snapshots',
      tags: ['projects'],
      description: 'Deletes a snapshot.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        location: z.string().exactOptional(),
        snapshotId: z.string().exactOptional(),
      }),
    )
    .output(DeleteSnapshotResponseSchema),
  getV1b3ProjectsProjectIdSnapshotsSnapshotId: oc
    .route({
      method: 'GET',
      path: '/v1b3/projects/{projectId}/snapshots/{snapshotId}',
      tags: ['projects'],
      description: 'Gets information about a snapshot.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        snapshotId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        location: z.string().exactOptional(),
      }),
    )
    .output(SnapshotSchema),
  postV1b3ProjectsProjectIdTemplates: oc
    .route({
      method: 'POST',
      path: '/v1b3/projects/{projectId}/templates',
      tags: ['projects'],
      description:
        'Creates a Cloud Dataflow job from a template. Do not enter confidential information when you supply string values using the API.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        environment: RuntimeEnvironmentSchema.exactOptional(),
        gcsPath: z
          .string()
          .meta({
            description:
              'Required. A Cloud Storage path to the template from which to create the job. Must be a valid Cloud Storage URL, beginning with `gs://`.',
          })
          .exactOptional(),
        jobName: z
          .string()
          .meta({ description: 'Required. The job name to use for the created job.' })
          .exactOptional(),
        location: z
          .string()
          .meta({
            description:
              'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) to which to direct the request.',
          })
          .exactOptional(),
        parameters: z
          .record(z.string(), z.string())
          .meta({ description: 'The runtime parameters to pass to the job.' })
          .exactOptional(),
      }),
    )
    .output(JobSchema),
  getV1b3ProjectsProjectIdTemplatesGet: oc
    .route({
      method: 'GET',
      path: '/v1b3/projects/{projectId}/templates:get',
      tags: ['projects'],
      description: 'Get the template associated with a template.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        gcsPath: z.string().exactOptional(),
        location: z.string().exactOptional(),
        view: z.literal('METADATA_ONLY').exactOptional(),
      }),
    )
    .output(GetTemplateResponseSchema),
  postV1b3ProjectsProjectIdTemplatesLaunch: oc
    .route({
      method: 'POST',
      path: '/v1b3/projects/{projectId}/templates:launch',
      tags: ['projects'],
      description: 'Launch a template.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'dynamicTemplate.gcsPath': z.string().exactOptional(),
        'dynamicTemplate.stagingLocation': z.string().exactOptional(),
        gcsPath: z.string().exactOptional(),
        location: z.string().exactOptional(),
        validateOnly: z.stringbool().exactOptional(),
        environment: RuntimeEnvironmentSchema.exactOptional(),
        jobName: z
          .string()
          .meta({
            description:
              'Required. The job name to use for the created job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
          })
          .exactOptional(),
        parameters: z
          .record(z.string(), z.string())
          .meta({ description: 'The runtime parameters to pass to the job.' })
          .exactOptional(),
        transformNameMapping: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Only applicable when updating a pipeline. Map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
          })
          .exactOptional(),
        update: z
          .boolean()
          .meta({
            description:
              'If set, replace the existing pipeline with the name specified by jobName with this pipeline, preserving state.',
          })
          .exactOptional(),
      }),
    )
    .output(LaunchTemplateResponseSchema),
}
