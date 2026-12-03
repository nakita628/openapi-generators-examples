import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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

const t = initTRPC.create()

export const v1b3Router = t.router({
  postV1b3ProjectsProjectIdWorkerMessages: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        location: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the job.',
            ),
          ),
        ),
        workerMessages: v.optional(
          v.pipe(v.array(WorkerMessageSchema), v.description('The WorkerMessages to send.')),
        ),
      }),
    )
    .output(SendWorkerMessagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdJobs: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        filter: v.optional(v.picklist(['UNKNOWN', 'ALL', 'TERMINATED', 'ACTIVE'])),
        location: v.optional(v.string()),
        name: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        view: v.optional(
          v.picklist([
            'JOB_VIEW_UNKNOWN',
            'JOB_VIEW_SUMMARY',
            'JOB_VIEW_ALL',
            'JOB_VIEW_DESCRIPTION',
          ]),
        ),
      }),
    )
    .output(ListJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdJobs: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        location: v.optional(v.string()),
        replaceJobId: v.optional(v.string()),
        view: v.optional(
          v.picklist([
            'JOB_VIEW_UNKNOWN',
            'JOB_VIEW_SUMMARY',
            'JOB_VIEW_ALL',
            'JOB_VIEW_DESCRIPTION',
          ]),
        ),
        clientRequestId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The client's unique identifier of the job, re-used across retried attempts. If this field is set, the service will ensure its uniqueness. The request to create a job will fail if the service has knowledge of a previously submitted job with the same client's ID and job name. The caller may use this field to ensure idempotence of job creation across retried attempts to create a job. By default, the field is empty and, in that case, the service ignores it.",
            ),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The timestamp when the job was initially created. Immutable and set by the Cloud Dataflow service.',
            ),
          ),
        ),
        createdFromSnapshotId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "If this is specified, the job's initial state is populated from the given snapshot.",
            ),
          ),
        ),
        currentState: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'The current state of the job. Jobs are created in the `JOB_STATE_STOPPED` state unless otherwise specified. A job in the `JOB_STATE_RUNNING` state may asynchronously enter a terminal state. After a job has reached a terminal state, no further state updates may be made. This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
            ),
          ),
        ),
        currentStateTime: v.optional(
          v.pipe(v.string(), v.description('The timestamp associated with the current state.')),
        ),
        environment: v.optional(
          v.pipe(EnvironmentSchema, v.description('The environment for the job.')),
        ),
        executionInfo: v.optional(v.pipe(JobExecutionInfoSchema, v.description('Deprecated.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique ID of this job. This field is set by the Cloud Dataflow service when the Job is created, and is immutable for the life of the job.',
            ),
          ),
        ),
        jobMetadata: v.optional(
          v.pipe(
            JobMetadataSchema,
            v.description(
              'This field is populated by the Dataflow service to support filtering jobs by the metadata values provided here. Populated for ListJobs and all GetJob views SUMMARY and higher.',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'User-defined labels for this job. The labels map can contain no more than 64 entries. Entries of the labels map are UTF8 strings that comply with the following restrictions: * Keys must conform to regexp: \\p{Ll}\\p{Lo}{0,62} * Values must conform to regexp: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} * Both keys and values are additionally constrained to be <= 128 bytes in size.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user-specified Cloud Dataflow job name. Only one Job with a given name can exist in a project within one region at any given time. Jobs in different regions can have the same name. If a caller attempts to create a Job with the same name as an already-existing Job, the attempt returns the existing Job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
            ),
          ),
        ),
        pipelineDescription: v.optional(
          v.pipe(
            PipelineDescriptionSchema,
            v.description(
              'Preliminary field: The format of this data may change at any time. A description of the user pipeline and stages through which it is executed. Created by Cloud Dataflow service. Only retrieved with JOB_VIEW_DESCRIPTION or JOB_VIEW_ALL.',
            ),
          ),
        ),
        replacedByJobId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If another job is an update of this job (and thus, this job is in `JOB_STATE_UPDATED`), this field contains the ID of that job.',
            ),
          ),
        ),
        requestedState: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              "The job's requested state. `UpdateJob` may be used to switch between the `JOB_STATE_STOPPED` and `JOB_STATE_RUNNING` states, by setting requested_state. `UpdateJob` may also be used to directly set a job's requested state to `JOB_STATE_CANCELLED` or `JOB_STATE_DONE`, irrevocably terminating the job if it has not already reached a terminal state.",
            ),
          ),
        ),
        satisfiesPzs: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Reserved for future use. This field is set only in responses from the server; it is ignored if it is set in any requests.',
            ),
          ),
        ),
        stageStates: v.optional(
          v.pipe(
            v.array(ExecutionStageStateSchema),
            v.description(
              'This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
            ),
          ),
        ),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The timestamp when the job was started (transitioned to JOB_STATE_PENDING). Flexible resource scheduling jobs are started with some delay after job creation, so start_time is unset before start and is updated when the job is started by the Cloud Dataflow service. For other jobs, start_time always equals to create_time and is immutable and set by the Cloud Dataflow service.',
            ),
          ),
        ),
        steps: v.optional(
          v.pipe(
            v.array(StepSchema),
            v.description(
              'Exactly one of step or steps_location should be specified. The top-level steps that constitute the entire job. Only retrieved with JOB_VIEW_ALL.',
            ),
          ),
        ),
        stepsLocation: v.optional(
          v.pipe(
            v.string(),
            v.description('The Cloud Storage location where the steps are stored.'),
          ),
        ),
        tempFiles: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A set of files the system should be aware of that are used for temporary storage. These temporary files will be removed on job completion. No duplicates are allowed. No file patterns are supported. The supported files are: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
            ),
          ),
        ),
        transformNameMapping: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'The map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['JOB_TYPE_UNKNOWN', 'JOB_TYPE_BATCH', 'JOB_TYPE_STREAMING']),
            v.description('The type of Cloud Dataflow job.'),
          ),
        ),
      }),
    )
    .output(JobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdJobsJobId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        jobId: v.string(),
        location: v.optional(v.string()),
        view: v.optional(
          v.picklist([
            'JOB_VIEW_UNKNOWN',
            'JOB_VIEW_SUMMARY',
            'JOB_VIEW_ALL',
            'JOB_VIEW_DESCRIPTION',
          ]),
        ),
      }),
    )
    .output(JobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1b3ProjectsProjectIdJobsJobId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        jobId: v.string(),
        location: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        clientRequestId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The client's unique identifier of the job, re-used across retried attempts. If this field is set, the service will ensure its uniqueness. The request to create a job will fail if the service has knowledge of a previously submitted job with the same client's ID and job name. The caller may use this field to ensure idempotence of job creation across retried attempts to create a job. By default, the field is empty and, in that case, the service ignores it.",
            ),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The timestamp when the job was initially created. Immutable and set by the Cloud Dataflow service.',
            ),
          ),
        ),
        createdFromSnapshotId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "If this is specified, the job's initial state is populated from the given snapshot.",
            ),
          ),
        ),
        currentState: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'The current state of the job. Jobs are created in the `JOB_STATE_STOPPED` state unless otherwise specified. A job in the `JOB_STATE_RUNNING` state may asynchronously enter a terminal state. After a job has reached a terminal state, no further state updates may be made. This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
            ),
          ),
        ),
        currentStateTime: v.optional(
          v.pipe(v.string(), v.description('The timestamp associated with the current state.')),
        ),
        environment: v.optional(
          v.pipe(EnvironmentSchema, v.description('The environment for the job.')),
        ),
        executionInfo: v.optional(v.pipe(JobExecutionInfoSchema, v.description('Deprecated.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique ID of this job. This field is set by the Cloud Dataflow service when the Job is created, and is immutable for the life of the job.',
            ),
          ),
        ),
        jobMetadata: v.optional(
          v.pipe(
            JobMetadataSchema,
            v.description(
              'This field is populated by the Dataflow service to support filtering jobs by the metadata values provided here. Populated for ListJobs and all GetJob views SUMMARY and higher.',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'User-defined labels for this job. The labels map can contain no more than 64 entries. Entries of the labels map are UTF8 strings that comply with the following restrictions: * Keys must conform to regexp: \\p{Ll}\\p{Lo}{0,62} * Values must conform to regexp: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} * Both keys and values are additionally constrained to be <= 128 bytes in size.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user-specified Cloud Dataflow job name. Only one Job with a given name can exist in a project within one region at any given time. Jobs in different regions can have the same name. If a caller attempts to create a Job with the same name as an already-existing Job, the attempt returns the existing Job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
            ),
          ),
        ),
        pipelineDescription: v.optional(
          v.pipe(
            PipelineDescriptionSchema,
            v.description(
              'Preliminary field: The format of this data may change at any time. A description of the user pipeline and stages through which it is executed. Created by Cloud Dataflow service. Only retrieved with JOB_VIEW_DESCRIPTION or JOB_VIEW_ALL.',
            ),
          ),
        ),
        replaceJobId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If this job is an update of an existing job, this field is the job ID of the job it replaced. When sending a `CreateJobRequest`, you can update a job by specifying it here. The job named here is stopped, and its intermediate state is transferred to this job.',
            ),
          ),
        ),
        replacedByJobId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If another job is an update of this job (and thus, this job is in `JOB_STATE_UPDATED`), this field contains the ID of that job.',
            ),
          ),
        ),
        requestedState: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              "The job's requested state. `UpdateJob` may be used to switch between the `JOB_STATE_STOPPED` and `JOB_STATE_RUNNING` states, by setting requested_state. `UpdateJob` may also be used to directly set a job's requested state to `JOB_STATE_CANCELLED` or `JOB_STATE_DONE`, irrevocably terminating the job if it has not already reached a terminal state.",
            ),
          ),
        ),
        satisfiesPzs: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Reserved for future use. This field is set only in responses from the server; it is ignored if it is set in any requests.',
            ),
          ),
        ),
        stageStates: v.optional(
          v.pipe(
            v.array(ExecutionStageStateSchema),
            v.description(
              'This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
            ),
          ),
        ),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The timestamp when the job was started (transitioned to JOB_STATE_PENDING). Flexible resource scheduling jobs are started with some delay after job creation, so start_time is unset before start and is updated when the job is started by the Cloud Dataflow service. For other jobs, start_time always equals to create_time and is immutable and set by the Cloud Dataflow service.',
            ),
          ),
        ),
        steps: v.optional(
          v.pipe(
            v.array(StepSchema),
            v.description(
              'Exactly one of step or steps_location should be specified. The top-level steps that constitute the entire job. Only retrieved with JOB_VIEW_ALL.',
            ),
          ),
        ),
        stepsLocation: v.optional(
          v.pipe(
            v.string(),
            v.description('The Cloud Storage location where the steps are stored.'),
          ),
        ),
        tempFiles: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A set of files the system should be aware of that are used for temporary storage. These temporary files will be removed on job completion. No duplicates are allowed. No file patterns are supported. The supported files are: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
            ),
          ),
        ),
        transformNameMapping: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'The map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['JOB_TYPE_UNKNOWN', 'JOB_TYPE_BATCH', 'JOB_TYPE_STREAMING']),
            v.description('The type of Cloud Dataflow job.'),
          ),
        ),
      }),
    )
    .output(JobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdJobsJobIdDebugGetConfig: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        jobId: v.string(),
        componentId: v.optional(
          v.pipe(
            v.string(),
            v.description('The internal component id for which debug configuration is requested.'),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the job specified by job_id.',
            ),
          ),
        ),
        workerId: v.optional(
          v.pipe(v.string(), v.description('The worker id, i.e., VM hostname.')),
        ),
      }),
    )
    .output(GetDebugConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdJobsJobIdDebugSendCapture: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        jobId: v.string(),
        componentId: v.optional(
          v.pipe(
            v.string(),
            v.description('The internal component id for which debug information is sent.'),
          ),
        ),
        data: v.optional(v.pipe(v.string(), v.description('The encoded debug information.'))),
        dataFormat: v.optional(
          v.pipe(
            v.picklist(['DATA_FORMAT_UNSPECIFIED', 'RAW', 'JSON', 'ZLIB', 'BROTLI']),
            v.description('Format for the data field above (id=5).'),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the job specified by job_id.',
            ),
          ),
        ),
        workerId: v.optional(
          v.pipe(v.string(), v.description('The worker id, i.e., VM hostname.')),
        ),
      }),
    )
    .output(SendDebugCaptureResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdJobsJobIdMessages: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        jobId: v.string(),
        endTime: v.optional(v.string()),
        location: v.optional(v.string()),
        minimumImportance: v.optional(
          v.picklist([
            'JOB_MESSAGE_IMPORTANCE_UNKNOWN',
            'JOB_MESSAGE_DEBUG',
            'JOB_MESSAGE_DETAILED',
            'JOB_MESSAGE_BASIC',
            'JOB_MESSAGE_WARNING',
            'JOB_MESSAGE_ERROR',
          ]),
        ),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        startTime: v.optional(v.string()),
      }),
    )
    .output(ListJobMessagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdJobsJobIdMetrics: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        jobId: v.string(),
        location: v.optional(v.string()),
        startTime: v.optional(v.string()),
      }),
    )
    .output(JobMetricsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdJobsJobIdWorkItemsLease: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        jobId: v.string(),
        currentWorkerTime: v.optional(
          v.pipe(v.string(), v.description('The current timestamp at the worker.')),
        ),
        location: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the WorkItem's job.",
            ),
          ),
        ),
        requestedLeaseDuration: v.optional(
          v.pipe(v.string(), v.description('The initial lease period.')),
        ),
        unifiedWorkerRequest: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.any(),
                v.description('Properties of the object. Contains field @type with type URL.'),
              ),
            ),
            v.description('Untranslated bag-of-bytes WorkRequest from UnifiedWorker.'),
          ),
        ),
        workItemTypes: v.optional(
          v.pipe(v.array(v.string()), v.description('Filter for WorkItem type.')),
        ),
        workerCapabilities: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Worker capabilities. WorkItems might be limited to workers with specific capabilities.',
            ),
          ),
        ),
        workerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies the worker leasing work -- typically the ID of the virtual machine running the worker.',
            ),
          ),
        ),
      }),
    )
    .output(LeaseWorkItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdJobsJobIdWorkItemsReportStatus: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        jobId: v.string(),
        currentWorkerTime: v.optional(
          v.pipe(v.string(), v.description('The current timestamp at the worker.')),
        ),
        location: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the WorkItem's job.",
            ),
          ),
        ),
        unifiedWorkerRequest: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.any(),
                v.description('Properties of the object. Contains field @type with type URL.'),
              ),
            ),
            v.description(
              'Untranslated bag-of-bytes WorkProgressUpdateRequest from UnifiedWorker.',
            ),
          ),
        ),
        workItemStatuses: v.optional(
          v.pipe(
            v.array(WorkItemStatusSchema),
            v.description(
              'The order is unimportant, except that the order of the WorkItemServiceState messages in the ReportWorkItemStatusResponse corresponds to the order of WorkItemStatus messages here.',
            ),
          ),
        ),
        workerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the worker reporting the WorkItem status. If this does not match the ID of the worker which the Dataflow service believes currently has the lease on the WorkItem, the report will be dropped (with an error response).',
            ),
          ),
        ),
      }),
    )
    .output(ReportWorkItemStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdJobsJobIdSnapshot: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        jobId: v.string(),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('User specified description of the snapshot. Maybe empty.'),
          ),
        ),
        location: v.optional(
          v.pipe(v.string(), v.description('The location that contains this job.')),
        ),
        snapshotSources: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If true, perform snapshots for sources which support this.'),
          ),
        ),
        ttl: v.optional(v.pipe(v.string(), v.description('TTL for the snapshot.'))),
      }),
    )
    .output(SnapshotSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdJobsAggregated: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        filter: v.optional(v.picklist(['UNKNOWN', 'ALL', 'TERMINATED', 'ACTIVE'])),
        location: v.optional(v.string()),
        name: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        view: v.optional(
          v.picklist([
            'JOB_VIEW_UNKNOWN',
            'JOB_VIEW_SUMMARY',
            'JOB_VIEW_ALL',
            'JOB_VIEW_DESCRIPTION',
          ]),
        ),
      }),
    )
    .output(ListJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdLocationsLocationWorkerMessages: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        location: v.string(),
        workerMessages: v.optional(
          v.pipe(v.array(WorkerMessageSchema), v.description('The WorkerMessages to send.')),
        ),
      }),
    )
    .output(SendWorkerMessagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdLocationsLocationFlexTemplatesLaunch: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        location: v.string(),
        launchParameter: v.optional(
          v.pipe(
            LaunchFlexTemplateParameterSchema,
            v.description('Required. Parameter to launch a job form Flex Template.'),
          ),
        ),
        validateOnly: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, the request is validated but not actually executed. Defaults to false.',
            ),
          ),
        ),
      }),
    )
    .output(LaunchFlexTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdLocationsLocationJobs: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        location: v.string(),
        filter: v.optional(v.picklist(['UNKNOWN', 'ALL', 'TERMINATED', 'ACTIVE'])),
        name: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        view: v.optional(
          v.picklist([
            'JOB_VIEW_UNKNOWN',
            'JOB_VIEW_SUMMARY',
            'JOB_VIEW_ALL',
            'JOB_VIEW_DESCRIPTION',
          ]),
        ),
      }),
    )
    .output(ListJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdLocationsLocationJobs: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        location: v.string(),
        replaceJobId: v.optional(v.string()),
        view: v.optional(
          v.picklist([
            'JOB_VIEW_UNKNOWN',
            'JOB_VIEW_SUMMARY',
            'JOB_VIEW_ALL',
            'JOB_VIEW_DESCRIPTION',
          ]),
        ),
        clientRequestId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The client's unique identifier of the job, re-used across retried attempts. If this field is set, the service will ensure its uniqueness. The request to create a job will fail if the service has knowledge of a previously submitted job with the same client's ID and job name. The caller may use this field to ensure idempotence of job creation across retried attempts to create a job. By default, the field is empty and, in that case, the service ignores it.",
            ),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The timestamp when the job was initially created. Immutable and set by the Cloud Dataflow service.',
            ),
          ),
        ),
        createdFromSnapshotId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "If this is specified, the job's initial state is populated from the given snapshot.",
            ),
          ),
        ),
        currentState: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'The current state of the job. Jobs are created in the `JOB_STATE_STOPPED` state unless otherwise specified. A job in the `JOB_STATE_RUNNING` state may asynchronously enter a terminal state. After a job has reached a terminal state, no further state updates may be made. This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
            ),
          ),
        ),
        currentStateTime: v.optional(
          v.pipe(v.string(), v.description('The timestamp associated with the current state.')),
        ),
        environment: v.optional(
          v.pipe(EnvironmentSchema, v.description('The environment for the job.')),
        ),
        executionInfo: v.optional(v.pipe(JobExecutionInfoSchema, v.description('Deprecated.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique ID of this job. This field is set by the Cloud Dataflow service when the Job is created, and is immutable for the life of the job.',
            ),
          ),
        ),
        jobMetadata: v.optional(
          v.pipe(
            JobMetadataSchema,
            v.description(
              'This field is populated by the Dataflow service to support filtering jobs by the metadata values provided here. Populated for ListJobs and all GetJob views SUMMARY and higher.',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'User-defined labels for this job. The labels map can contain no more than 64 entries. Entries of the labels map are UTF8 strings that comply with the following restrictions: * Keys must conform to regexp: \\p{Ll}\\p{Lo}{0,62} * Values must conform to regexp: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} * Both keys and values are additionally constrained to be <= 128 bytes in size.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user-specified Cloud Dataflow job name. Only one Job with a given name can exist in a project within one region at any given time. Jobs in different regions can have the same name. If a caller attempts to create a Job with the same name as an already-existing Job, the attempt returns the existing Job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
            ),
          ),
        ),
        pipelineDescription: v.optional(
          v.pipe(
            PipelineDescriptionSchema,
            v.description(
              'Preliminary field: The format of this data may change at any time. A description of the user pipeline and stages through which it is executed. Created by Cloud Dataflow service. Only retrieved with JOB_VIEW_DESCRIPTION or JOB_VIEW_ALL.',
            ),
          ),
        ),
        replacedByJobId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If another job is an update of this job (and thus, this job is in `JOB_STATE_UPDATED`), this field contains the ID of that job.',
            ),
          ),
        ),
        requestedState: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              "The job's requested state. `UpdateJob` may be used to switch between the `JOB_STATE_STOPPED` and `JOB_STATE_RUNNING` states, by setting requested_state. `UpdateJob` may also be used to directly set a job's requested state to `JOB_STATE_CANCELLED` or `JOB_STATE_DONE`, irrevocably terminating the job if it has not already reached a terminal state.",
            ),
          ),
        ),
        satisfiesPzs: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Reserved for future use. This field is set only in responses from the server; it is ignored if it is set in any requests.',
            ),
          ),
        ),
        stageStates: v.optional(
          v.pipe(
            v.array(ExecutionStageStateSchema),
            v.description(
              'This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
            ),
          ),
        ),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The timestamp when the job was started (transitioned to JOB_STATE_PENDING). Flexible resource scheduling jobs are started with some delay after job creation, so start_time is unset before start and is updated when the job is started by the Cloud Dataflow service. For other jobs, start_time always equals to create_time and is immutable and set by the Cloud Dataflow service.',
            ),
          ),
        ),
        steps: v.optional(
          v.pipe(
            v.array(StepSchema),
            v.description(
              'Exactly one of step or steps_location should be specified. The top-level steps that constitute the entire job. Only retrieved with JOB_VIEW_ALL.',
            ),
          ),
        ),
        stepsLocation: v.optional(
          v.pipe(
            v.string(),
            v.description('The Cloud Storage location where the steps are stored.'),
          ),
        ),
        tempFiles: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A set of files the system should be aware of that are used for temporary storage. These temporary files will be removed on job completion. No duplicates are allowed. No file patterns are supported. The supported files are: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
            ),
          ),
        ),
        transformNameMapping: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'The map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['JOB_TYPE_UNKNOWN', 'JOB_TYPE_BATCH', 'JOB_TYPE_STREAMING']),
            v.description('The type of Cloud Dataflow job.'),
          ),
        ),
      }),
    )
    .output(JobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdLocationsLocationJobsJobId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        location: v.string(),
        jobId: v.string(),
        view: v.optional(
          v.picklist([
            'JOB_VIEW_UNKNOWN',
            'JOB_VIEW_SUMMARY',
            'JOB_VIEW_ALL',
            'JOB_VIEW_DESCRIPTION',
          ]),
        ),
      }),
    )
    .output(JobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1b3ProjectsProjectIdLocationsLocationJobsJobId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        location: v.string(),
        jobId: v.string(),
        updateMask: v.optional(v.string()),
        clientRequestId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The client's unique identifier of the job, re-used across retried attempts. If this field is set, the service will ensure its uniqueness. The request to create a job will fail if the service has knowledge of a previously submitted job with the same client's ID and job name. The caller may use this field to ensure idempotence of job creation across retried attempts to create a job. By default, the field is empty and, in that case, the service ignores it.",
            ),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The timestamp when the job was initially created. Immutable and set by the Cloud Dataflow service.',
            ),
          ),
        ),
        createdFromSnapshotId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "If this is specified, the job's initial state is populated from the given snapshot.",
            ),
          ),
        ),
        currentState: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'The current state of the job. Jobs are created in the `JOB_STATE_STOPPED` state unless otherwise specified. A job in the `JOB_STATE_RUNNING` state may asynchronously enter a terminal state. After a job has reached a terminal state, no further state updates may be made. This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
            ),
          ),
        ),
        currentStateTime: v.optional(
          v.pipe(v.string(), v.description('The timestamp associated with the current state.')),
        ),
        environment: v.optional(
          v.pipe(EnvironmentSchema, v.description('The environment for the job.')),
        ),
        executionInfo: v.optional(v.pipe(JobExecutionInfoSchema, v.description('Deprecated.'))),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique ID of this job. This field is set by the Cloud Dataflow service when the Job is created, and is immutable for the life of the job.',
            ),
          ),
        ),
        jobMetadata: v.optional(
          v.pipe(
            JobMetadataSchema,
            v.description(
              'This field is populated by the Dataflow service to support filtering jobs by the metadata values provided here. Populated for ListJobs and all GetJob views SUMMARY and higher.',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'User-defined labels for this job. The labels map can contain no more than 64 entries. Entries of the labels map are UTF8 strings that comply with the following restrictions: * Keys must conform to regexp: \\p{Ll}\\p{Lo}{0,62} * Values must conform to regexp: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} * Both keys and values are additionally constrained to be <= 128 bytes in size.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user-specified Cloud Dataflow job name. Only one Job with a given name can exist in a project within one region at any given time. Jobs in different regions can have the same name. If a caller attempts to create a Job with the same name as an already-existing Job, the attempt returns the existing Job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
            ),
          ),
        ),
        pipelineDescription: v.optional(
          v.pipe(
            PipelineDescriptionSchema,
            v.description(
              'Preliminary field: The format of this data may change at any time. A description of the user pipeline and stages through which it is executed. Created by Cloud Dataflow service. Only retrieved with JOB_VIEW_DESCRIPTION or JOB_VIEW_ALL.',
            ),
          ),
        ),
        replaceJobId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If this job is an update of an existing job, this field is the job ID of the job it replaced. When sending a `CreateJobRequest`, you can update a job by specifying it here. The job named here is stopped, and its intermediate state is transferred to this job.',
            ),
          ),
        ),
        replacedByJobId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If another job is an update of this job (and thus, this job is in `JOB_STATE_UPDATED`), this field contains the ID of that job.',
            ),
          ),
        ),
        requestedState: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              "The job's requested state. `UpdateJob` may be used to switch between the `JOB_STATE_STOPPED` and `JOB_STATE_RUNNING` states, by setting requested_state. `UpdateJob` may also be used to directly set a job's requested state to `JOB_STATE_CANCELLED` or `JOB_STATE_DONE`, irrevocably terminating the job if it has not already reached a terminal state.",
            ),
          ),
        ),
        satisfiesPzs: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Reserved for future use. This field is set only in responses from the server; it is ignored if it is set in any requests.',
            ),
          ),
        ),
        stageStates: v.optional(
          v.pipe(
            v.array(ExecutionStageStateSchema),
            v.description(
              'This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
            ),
          ),
        ),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The timestamp when the job was started (transitioned to JOB_STATE_PENDING). Flexible resource scheduling jobs are started with some delay after job creation, so start_time is unset before start and is updated when the job is started by the Cloud Dataflow service. For other jobs, start_time always equals to create_time and is immutable and set by the Cloud Dataflow service.',
            ),
          ),
        ),
        steps: v.optional(
          v.pipe(
            v.array(StepSchema),
            v.description(
              'Exactly one of step or steps_location should be specified. The top-level steps that constitute the entire job. Only retrieved with JOB_VIEW_ALL.',
            ),
          ),
        ),
        stepsLocation: v.optional(
          v.pipe(
            v.string(),
            v.description('The Cloud Storage location where the steps are stored.'),
          ),
        ),
        tempFiles: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A set of files the system should be aware of that are used for temporary storage. These temporary files will be removed on job completion. No duplicates are allowed. No file patterns are supported. The supported files are: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
            ),
          ),
        ),
        transformNameMapping: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'The map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['JOB_TYPE_UNKNOWN', 'JOB_TYPE_BATCH', 'JOB_TYPE_STREAMING']),
            v.description('The type of Cloud Dataflow job.'),
          ),
        ),
      }),
    )
    .output(JobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugGetConfig: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        location: v.string(),
        jobId: v.string(),
        componentId: v.optional(
          v.pipe(
            v.string(),
            v.description('The internal component id for which debug configuration is requested.'),
          ),
        ),
        workerId: v.optional(
          v.pipe(v.string(), v.description('The worker id, i.e., VM hostname.')),
        ),
      }),
    )
    .output(GetDebugConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugSendCapture: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        location: v.string(),
        jobId: v.string(),
        componentId: v.optional(
          v.pipe(
            v.string(),
            v.description('The internal component id for which debug information is sent.'),
          ),
        ),
        data: v.optional(v.pipe(v.string(), v.description('The encoded debug information.'))),
        dataFormat: v.optional(
          v.pipe(
            v.picklist(['DATA_FORMAT_UNSPECIFIED', 'RAW', 'JSON', 'ZLIB', 'BROTLI']),
            v.description('Format for the data field above (id=5).'),
          ),
        ),
        workerId: v.optional(
          v.pipe(v.string(), v.description('The worker id, i.e., VM hostname.')),
        ),
      }),
    )
    .output(SendDebugCaptureResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdLocationsLocationJobsJobIdExecutionDetails: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        location: v.string(),
        jobId: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(JobExecutionDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMessages: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        location: v.string(),
        jobId: v.string(),
        endTime: v.optional(v.string()),
        minimumImportance: v.optional(
          v.picklist([
            'JOB_MESSAGE_IMPORTANCE_UNKNOWN',
            'JOB_MESSAGE_DEBUG',
            'JOB_MESSAGE_DETAILED',
            'JOB_MESSAGE_BASIC',
            'JOB_MESSAGE_WARNING',
            'JOB_MESSAGE_ERROR',
          ]),
        ),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        startTime: v.optional(v.string()),
      }),
    )
    .output(ListJobMessagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMetrics: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        location: v.string(),
        jobId: v.string(),
        startTime: v.optional(v.string()),
      }),
    )
    .output(JobMetricsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshots: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        location: v.string(),
        jobId: v.string(),
      }),
    )
    .output(ListSnapshotsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdLocationsLocationJobsJobIdStagesStageIdExecutionDetails: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        location: v.string(),
        jobId: v.string(),
        stageId: v.string(),
        endTime: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        startTime: v.optional(v.string()),
      }),
    )
    .output(StageExecutionDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsLease: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        location: v.string(),
        jobId: v.string(),
        currentWorkerTime: v.optional(
          v.pipe(v.string(), v.description('The current timestamp at the worker.')),
        ),
        requestedLeaseDuration: v.optional(
          v.pipe(v.string(), v.description('The initial lease period.')),
        ),
        unifiedWorkerRequest: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.any(),
                v.description('Properties of the object. Contains field @type with type URL.'),
              ),
            ),
            v.description('Untranslated bag-of-bytes WorkRequest from UnifiedWorker.'),
          ),
        ),
        workItemTypes: v.optional(
          v.pipe(v.array(v.string()), v.description('Filter for WorkItem type.')),
        ),
        workerCapabilities: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Worker capabilities. WorkItems might be limited to workers with specific capabilities.',
            ),
          ),
        ),
        workerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifies the worker leasing work -- typically the ID of the virtual machine running the worker.',
            ),
          ),
        ),
      }),
    )
    .output(LeaseWorkItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsReportStatus: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        location: v.string(),
        jobId: v.string(),
        currentWorkerTime: v.optional(
          v.pipe(v.string(), v.description('The current timestamp at the worker.')),
        ),
        unifiedWorkerRequest: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.any(),
                v.description('Properties of the object. Contains field @type with type URL.'),
              ),
            ),
            v.description(
              'Untranslated bag-of-bytes WorkProgressUpdateRequest from UnifiedWorker.',
            ),
          ),
        ),
        workItemStatuses: v.optional(
          v.pipe(
            v.array(WorkItemStatusSchema),
            v.description(
              'The order is unimportant, except that the order of the WorkItemServiceState messages in the ReportWorkItemStatusResponse corresponds to the order of WorkItemStatus messages here.',
            ),
          ),
        ),
        workerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the worker reporting the WorkItem status. If this does not match the ID of the worker which the Dataflow service believes currently has the lease on the WorkItem, the report will be dropped (with an error response).',
            ),
          ),
        ),
      }),
    )
    .output(ReportWorkItemStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshot: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        location: v.string(),
        jobId: v.string(),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('User specified description of the snapshot. Maybe empty.'),
          ),
        ),
        snapshotSources: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If true, perform snapshots for sources which support this.'),
          ),
        ),
        ttl: v.optional(v.pipe(v.string(), v.description('TTL for the snapshot.'))),
      }),
    )
    .output(SnapshotSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdLocationsLocationSnapshots: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        location: v.string(),
        jobId: v.optional(v.string()),
      }),
    )
    .output(ListSnapshotsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        location: v.string(),
        snapshotId: v.string(),
      }),
    )
    .output(SnapshotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        location: v.string(),
        snapshotId: v.string(),
      }),
    )
    .output(DeleteSnapshotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdLocationsLocationTemplates: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        location: v.string(),
        environment: v.optional(
          v.pipe(RuntimeEnvironmentSchema, v.description('The runtime environment for the job.')),
        ),
        gcsPath: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. A Cloud Storage path to the template from which to create the job. Must be a valid Cloud Storage URL, beginning with `gs://`.',
            ),
          ),
        ),
        jobName: v.optional(
          v.pipe(v.string(), v.description('Required. The job name to use for the created job.')),
        ),
        parameters: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('The runtime parameters to pass to the job.'),
          ),
        ),
      }),
    )
    .output(JobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdLocationsLocationTemplatesGet: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        location: v.string(),
        gcsPath: v.optional(v.string()),
        view: v.optional(v.literal('METADATA_ONLY')),
      }),
    )
    .output(GetTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdLocationsLocationTemplatesLaunch: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        location: v.string(),
        'dynamicTemplate.gcsPath': v.optional(v.string()),
        'dynamicTemplate.stagingLocation': v.optional(v.string()),
        gcsPath: v.optional(v.string()),
        validateOnly: v.optional(v.boolean()),
        environment: v.optional(
          v.pipe(RuntimeEnvironmentSchema, v.description('The runtime environment for the job.')),
        ),
        jobName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The job name to use for the created job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
            ),
          ),
        ),
        parameters: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('The runtime parameters to pass to the job.'),
          ),
        ),
        transformNameMapping: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Only applicable when updating a pipeline. Map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
            ),
          ),
        ),
        update: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set, replace the existing pipeline with the name specified by jobName with this pipeline, preserving state.',
            ),
          ),
        ),
      }),
    )
    .output(LaunchTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdSnapshots: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        jobId: v.optional(v.string()),
        location: v.optional(v.string()),
      }),
    )
    .output(ListSnapshotsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1b3ProjectsProjectIdSnapshots: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        location: v.optional(v.string()),
        snapshotId: v.optional(v.string()),
      }),
    )
    .output(DeleteSnapshotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdSnapshotsSnapshotId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        snapshotId: v.string(),
        location: v.optional(v.string()),
      }),
    )
    .output(SnapshotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdTemplates: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        environment: v.optional(
          v.pipe(RuntimeEnvironmentSchema, v.description('The runtime environment for the job.')),
        ),
        gcsPath: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. A Cloud Storage path to the template from which to create the job. Must be a valid Cloud Storage URL, beginning with `gs://`.',
            ),
          ),
        ),
        jobName: v.optional(
          v.pipe(v.string(), v.description('Required. The job name to use for the created job.')),
        ),
        location: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) to which to direct the request.',
            ),
          ),
        ),
        parameters: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('The runtime parameters to pass to the job.'),
          ),
        ),
      }),
    )
    .output(JobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdTemplatesGet: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        gcsPath: v.optional(v.string()),
        location: v.optional(v.string()),
        view: v.optional(v.literal('METADATA_ONLY')),
      }),
    )
    .output(GetTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdTemplatesLaunch: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        'dynamicTemplate.gcsPath': v.optional(v.string()),
        'dynamicTemplate.stagingLocation': v.optional(v.string()),
        gcsPath: v.optional(v.string()),
        location: v.optional(v.string()),
        validateOnly: v.optional(v.boolean()),
        environment: v.optional(
          v.pipe(RuntimeEnvironmentSchema, v.description('The runtime environment for the job.')),
        ),
        jobName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The job name to use for the created job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
            ),
          ),
        ),
        parameters: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('The runtime parameters to pass to the job.'),
          ),
        ),
        transformNameMapping: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Only applicable when updating a pipeline. Map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
            ),
          ),
        ),
        update: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set, replace the existing pipeline with the name specified by jobName with this pipeline, preserving state.',
            ),
          ),
        ),
      }),
    )
    .output(LaunchTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
