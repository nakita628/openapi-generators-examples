import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          location: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the job.',
            }),
          ),
          workerMessages: Schema.optionalKey(
            Schema.Array(WorkerMessageSchema).annotate({
              description: 'The WorkerMessages to send.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SendWorkerMessagesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          filter: Schema.optionalKey(Schema.Literals(['UNKNOWN', 'ALL', 'TERMINATED', 'ACTIVE'])),
          location: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          view: Schema.optionalKey(
            Schema.Literals([
              'JOB_VIEW_UNKNOWN',
              'JOB_VIEW_SUMMARY',
              'JOB_VIEW_ALL',
              'JOB_VIEW_DESCRIPTION',
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListJobsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          location: Schema.optionalKey(Schema.String),
          replaceJobId: Schema.optionalKey(Schema.String),
          view: Schema.optionalKey(
            Schema.Literals([
              'JOB_VIEW_UNKNOWN',
              'JOB_VIEW_SUMMARY',
              'JOB_VIEW_ALL',
              'JOB_VIEW_DESCRIPTION',
            ]),
          ),
          clientRequestId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The client's unique identifier of the job, re-used across retried attempts. If this field is set, the service will ensure its uniqueness. The request to create a job will fail if the service has knowledge of a previously submitted job with the same client's ID and job name. The caller may use this field to ensure idempotence of job creation across retried attempts to create a job. By default, the field is empty and, in that case, the service ignores it.",
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The timestamp when the job was initially created. Immutable and set by the Cloud Dataflow service.',
            }),
          ),
          createdFromSnapshotId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "If this is specified, the job's initial state is populated from the given snapshot.",
            }),
          ),
          currentState: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'The current state of the job. Jobs are created in the `JOB_STATE_STOPPED` state unless otherwise specified. A job in the `JOB_STATE_RUNNING` state may asynchronously enter a terminal state. After a job has reached a terminal state, no further state updates may be made. This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
            }),
          ),
          currentStateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The timestamp associated with the current state.',
            }),
          ),
          environment: Schema.optionalKey(
            EnvironmentSchema.annotate({ description: 'The environment for the job.' }),
          ),
          executionInfo: Schema.optionalKey(
            JobExecutionInfoSchema.annotate({ description: 'Deprecated.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique ID of this job. This field is set by the Cloud Dataflow service when the Job is created, and is immutable for the life of the job.',
            }),
          ),
          jobMetadata: Schema.optionalKey(
            JobMetadataSchema.annotate({
              description:
                'This field is populated by the Dataflow service to support filtering jobs by the metadata values provided here. Populated for ListJobs and all GetJob views SUMMARY and higher.',
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'User-defined labels for this job. The labels map can contain no more than 64 entries. Entries of the labels map are UTF8 strings that comply with the following restrictions: * Keys must conform to regexp: \\p{Ll}\\p{Lo}{0,62} * Values must conform to regexp: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} * Both keys and values are additionally constrained to be <= 128 bytes in size.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user-specified Cloud Dataflow job name. Only one Job with a given name can exist in a project within one region at any given time. Jobs in different regions can have the same name. If a caller attempts to create a Job with the same name as an already-existing Job, the attempt returns the existing Job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
            }),
          ),
          pipelineDescription: Schema.optionalKey(
            PipelineDescriptionSchema.annotate({
              description:
                'Preliminary field: The format of this data may change at any time. A description of the user pipeline and stages through which it is executed. Created by Cloud Dataflow service. Only retrieved with JOB_VIEW_DESCRIPTION or JOB_VIEW_ALL.',
            }),
          ),
          replacedByJobId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If another job is an update of this job (and thus, this job is in `JOB_STATE_UPDATED`), this field contains the ID of that job.',
            }),
          ),
          requestedState: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                "The job's requested state. `UpdateJob` may be used to switch between the `JOB_STATE_STOPPED` and `JOB_STATE_RUNNING` states, by setting requested_state. `UpdateJob` may also be used to directly set a job's requested state to `JOB_STATE_CANCELLED` or `JOB_STATE_DONE`, irrevocably terminating the job if it has not already reached a terminal state.",
            }),
          ),
          satisfiesPzs: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Reserved for future use. This field is set only in responses from the server; it is ignored if it is set in any requests.',
            }),
          ),
          stageStates: Schema.optionalKey(
            Schema.Array(ExecutionStageStateSchema).annotate({
              description:
                'This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
            }),
          ),
          startTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The timestamp when the job was started (transitioned to JOB_STATE_PENDING). Flexible resource scheduling jobs are started with some delay after job creation, so start_time is unset before start and is updated when the job is started by the Cloud Dataflow service. For other jobs, start_time always equals to create_time and is immutable and set by the Cloud Dataflow service.',
            }),
          ),
          steps: Schema.optionalKey(
            Schema.Array(StepSchema).annotate({
              description:
                'Exactly one of step or steps_location should be specified. The top-level steps that constitute the entire job. Only retrieved with JOB_VIEW_ALL.',
            }),
          ),
          stepsLocation: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The Cloud Storage location where the steps are stored.',
            }),
          ),
          tempFiles: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A set of files the system should be aware of that are used for temporary storage. These temporary files will be removed on job completion. No duplicates are allowed. No file patterns are supported. The supported files are: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
            }),
          ),
          transformNameMapping: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'The map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['JOB_TYPE_UNKNOWN', 'JOB_TYPE_BATCH', 'JOB_TYPE_STREAMING']).annotate({
              description: 'The type of Cloud Dataflow job.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdJobsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          jobId: Schema.String,
          location: Schema.optionalKey(Schema.String),
          view: Schema.optionalKey(
            Schema.Literals([
              'JOB_VIEW_UNKNOWN',
              'JOB_VIEW_SUMMARY',
              'JOB_VIEW_ALL',
              'JOB_VIEW_DESCRIPTION',
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1b3ProjectsProjectIdJobsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          jobId: Schema.String,
          location: Schema.optionalKey(Schema.String),
          updateMask: Schema.optionalKey(Schema.String),
          clientRequestId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The client's unique identifier of the job, re-used across retried attempts. If this field is set, the service will ensure its uniqueness. The request to create a job will fail if the service has knowledge of a previously submitted job with the same client's ID and job name. The caller may use this field to ensure idempotence of job creation across retried attempts to create a job. By default, the field is empty and, in that case, the service ignores it.",
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The timestamp when the job was initially created. Immutable and set by the Cloud Dataflow service.',
            }),
          ),
          createdFromSnapshotId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "If this is specified, the job's initial state is populated from the given snapshot.",
            }),
          ),
          currentState: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'The current state of the job. Jobs are created in the `JOB_STATE_STOPPED` state unless otherwise specified. A job in the `JOB_STATE_RUNNING` state may asynchronously enter a terminal state. After a job has reached a terminal state, no further state updates may be made. This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
            }),
          ),
          currentStateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The timestamp associated with the current state.',
            }),
          ),
          environment: Schema.optionalKey(
            EnvironmentSchema.annotate({ description: 'The environment for the job.' }),
          ),
          executionInfo: Schema.optionalKey(
            JobExecutionInfoSchema.annotate({ description: 'Deprecated.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique ID of this job. This field is set by the Cloud Dataflow service when the Job is created, and is immutable for the life of the job.',
            }),
          ),
          jobMetadata: Schema.optionalKey(
            JobMetadataSchema.annotate({
              description:
                'This field is populated by the Dataflow service to support filtering jobs by the metadata values provided here. Populated for ListJobs and all GetJob views SUMMARY and higher.',
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'User-defined labels for this job. The labels map can contain no more than 64 entries. Entries of the labels map are UTF8 strings that comply with the following restrictions: * Keys must conform to regexp: \\p{Ll}\\p{Lo}{0,62} * Values must conform to regexp: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} * Both keys and values are additionally constrained to be <= 128 bytes in size.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user-specified Cloud Dataflow job name. Only one Job with a given name can exist in a project within one region at any given time. Jobs in different regions can have the same name. If a caller attempts to create a Job with the same name as an already-existing Job, the attempt returns the existing Job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
            }),
          ),
          pipelineDescription: Schema.optionalKey(
            PipelineDescriptionSchema.annotate({
              description:
                'Preliminary field: The format of this data may change at any time. A description of the user pipeline and stages through which it is executed. Created by Cloud Dataflow service. Only retrieved with JOB_VIEW_DESCRIPTION or JOB_VIEW_ALL.',
            }),
          ),
          replaceJobId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If this job is an update of an existing job, this field is the job ID of the job it replaced. When sending a `CreateJobRequest`, you can update a job by specifying it here. The job named here is stopped, and its intermediate state is transferred to this job.',
            }),
          ),
          replacedByJobId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If another job is an update of this job (and thus, this job is in `JOB_STATE_UPDATED`), this field contains the ID of that job.',
            }),
          ),
          requestedState: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                "The job's requested state. `UpdateJob` may be used to switch between the `JOB_STATE_STOPPED` and `JOB_STATE_RUNNING` states, by setting requested_state. `UpdateJob` may also be used to directly set a job's requested state to `JOB_STATE_CANCELLED` or `JOB_STATE_DONE`, irrevocably terminating the job if it has not already reached a terminal state.",
            }),
          ),
          satisfiesPzs: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Reserved for future use. This field is set only in responses from the server; it is ignored if it is set in any requests.',
            }),
          ),
          stageStates: Schema.optionalKey(
            Schema.Array(ExecutionStageStateSchema).annotate({
              description:
                'This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
            }),
          ),
          startTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The timestamp when the job was started (transitioned to JOB_STATE_PENDING). Flexible resource scheduling jobs are started with some delay after job creation, so start_time is unset before start and is updated when the job is started by the Cloud Dataflow service. For other jobs, start_time always equals to create_time and is immutable and set by the Cloud Dataflow service.',
            }),
          ),
          steps: Schema.optionalKey(
            Schema.Array(StepSchema).annotate({
              description:
                'Exactly one of step or steps_location should be specified. The top-level steps that constitute the entire job. Only retrieved with JOB_VIEW_ALL.',
            }),
          ),
          stepsLocation: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The Cloud Storage location where the steps are stored.',
            }),
          ),
          tempFiles: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A set of files the system should be aware of that are used for temporary storage. These temporary files will be removed on job completion. No duplicates are allowed. No file patterns are supported. The supported files are: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
            }),
          ),
          transformNameMapping: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'The map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['JOB_TYPE_UNKNOWN', 'JOB_TYPE_BATCH', 'JOB_TYPE_STREAMING']).annotate({
              description: 'The type of Cloud Dataflow job.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdJobsJobIdDebugGetConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          jobId: Schema.String,
          componentId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The internal component id for which debug configuration is requested.',
            }),
          ),
          location: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the job specified by job_id.',
            }),
          ),
          workerId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The worker id, i.e., VM hostname.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDebugConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdJobsJobIdDebugSendCapture: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          jobId: Schema.String,
          componentId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The internal component id for which debug information is sent.',
            }),
          ),
          data: Schema.optionalKey(
            Schema.String.annotate({ description: 'The encoded debug information.' }),
          ),
          dataFormat: Schema.optionalKey(
            Schema.Literals(['DATA_FORMAT_UNSPECIFIED', 'RAW', 'JSON', 'ZLIB', 'BROTLI']).annotate({
              description: 'Format for the data field above (id=5).',
            }),
          ),
          location: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the job specified by job_id.',
            }),
          ),
          workerId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The worker id, i.e., VM hostname.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SendDebugCaptureResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdJobsJobIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          jobId: Schema.String,
          endTime: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          minimumImportance: Schema.optionalKey(
            Schema.Literals([
              'JOB_MESSAGE_IMPORTANCE_UNKNOWN',
              'JOB_MESSAGE_DEBUG',
              'JOB_MESSAGE_DETAILED',
              'JOB_MESSAGE_BASIC',
              'JOB_MESSAGE_WARNING',
              'JOB_MESSAGE_ERROR',
            ]),
          ),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          startTime: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListJobMessagesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdJobsJobIdMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          jobId: Schema.String,
          location: Schema.optionalKey(Schema.String),
          startTime: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobMetricsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdJobsJobIdWorkItemsLease: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          jobId: Schema.String,
          currentWorkerTime: Schema.optionalKey(
            Schema.String.annotate({ description: 'The current timestamp at the worker.' }),
          ),
          location: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the WorkItem's job.",
            }),
          ),
          requestedLeaseDuration: Schema.optionalKey(
            Schema.String.annotate({ description: 'The initial lease period.' }),
          ),
          unifiedWorkerRequest: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Unknown.annotate({
                description: 'Properties of the object. Contains field @type with type URL.',
              }),
            ).annotate({
              description: 'Untranslated bag-of-bytes WorkRequest from UnifiedWorker.',
            }),
          ),
          workItemTypes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Filter for WorkItem type.' }),
          ),
          workerCapabilities: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Worker capabilities. WorkItems might be limited to workers with specific capabilities.',
            }),
          ),
          workerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies the worker leasing work -- typically the ID of the virtual machine running the worker.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LeaseWorkItemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdJobsJobIdWorkItemsReportStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          jobId: Schema.String,
          currentWorkerTime: Schema.optionalKey(
            Schema.String.annotate({ description: 'The current timestamp at the worker.' }),
          ),
          location: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) that contains the WorkItem's job.",
            }),
          ),
          unifiedWorkerRequest: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Unknown.annotate({
                description: 'Properties of the object. Contains field @type with type URL.',
              }),
            ).annotate({
              description:
                'Untranslated bag-of-bytes WorkProgressUpdateRequest from UnifiedWorker.',
            }),
          ),
          workItemStatuses: Schema.optionalKey(
            Schema.Array(WorkItemStatusSchema).annotate({
              description:
                'The order is unimportant, except that the order of the WorkItemServiceState messages in the ReportWorkItemStatusResponse corresponds to the order of WorkItemStatus messages here.',
            }),
          ),
          workerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the worker reporting the WorkItem status. If this does not match the ID of the worker which the Dataflow service believes currently has the lease on the WorkItem, the report will be dropped (with an error response).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportWorkItemStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdJobsJobIdSnapshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          jobId: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'User specified description of the snapshot. Maybe empty.',
            }),
          ),
          location: Schema.optionalKey(
            Schema.String.annotate({ description: 'The location that contains this job.' }),
          ),
          snapshotSources: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, perform snapshots for sources which support this.',
            }),
          ),
          ttl: Schema.optionalKey(Schema.String.annotate({ description: 'TTL for the snapshot.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SnapshotSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdJobsAggregated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          filter: Schema.optionalKey(Schema.Literals(['UNKNOWN', 'ALL', 'TERMINATED', 'ACTIVE'])),
          location: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          view: Schema.optionalKey(
            Schema.Literals([
              'JOB_VIEW_UNKNOWN',
              'JOB_VIEW_SUMMARY',
              'JOB_VIEW_ALL',
              'JOB_VIEW_DESCRIPTION',
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListJobsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdLocationsLocationWorkerMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          location: Schema.String,
          workerMessages: Schema.optionalKey(
            Schema.Array(WorkerMessageSchema).annotate({
              description: 'The WorkerMessages to send.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SendWorkerMessagesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdLocationsLocationFlexTemplatesLaunch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          location: Schema.String,
          launchParameter: Schema.optionalKey(
            LaunchFlexTemplateParameterSchema.annotate({
              description: 'Required. Parameter to launch a job form Flex Template.',
            }),
          ),
          validateOnly: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, the request is validated but not actually executed. Defaults to false.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LaunchFlexTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdLocationsLocationJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          location: Schema.String,
          filter: Schema.optionalKey(Schema.Literals(['UNKNOWN', 'ALL', 'TERMINATED', 'ACTIVE'])),
          name: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          view: Schema.optionalKey(
            Schema.Literals([
              'JOB_VIEW_UNKNOWN',
              'JOB_VIEW_SUMMARY',
              'JOB_VIEW_ALL',
              'JOB_VIEW_DESCRIPTION',
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListJobsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdLocationsLocationJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          location: Schema.String,
          replaceJobId: Schema.optionalKey(Schema.String),
          view: Schema.optionalKey(
            Schema.Literals([
              'JOB_VIEW_UNKNOWN',
              'JOB_VIEW_SUMMARY',
              'JOB_VIEW_ALL',
              'JOB_VIEW_DESCRIPTION',
            ]),
          ),
          clientRequestId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The client's unique identifier of the job, re-used across retried attempts. If this field is set, the service will ensure its uniqueness. The request to create a job will fail if the service has knowledge of a previously submitted job with the same client's ID and job name. The caller may use this field to ensure idempotence of job creation across retried attempts to create a job. By default, the field is empty and, in that case, the service ignores it.",
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The timestamp when the job was initially created. Immutable and set by the Cloud Dataflow service.',
            }),
          ),
          createdFromSnapshotId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "If this is specified, the job's initial state is populated from the given snapshot.",
            }),
          ),
          currentState: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'The current state of the job. Jobs are created in the `JOB_STATE_STOPPED` state unless otherwise specified. A job in the `JOB_STATE_RUNNING` state may asynchronously enter a terminal state. After a job has reached a terminal state, no further state updates may be made. This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
            }),
          ),
          currentStateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The timestamp associated with the current state.',
            }),
          ),
          environment: Schema.optionalKey(
            EnvironmentSchema.annotate({ description: 'The environment for the job.' }),
          ),
          executionInfo: Schema.optionalKey(
            JobExecutionInfoSchema.annotate({ description: 'Deprecated.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique ID of this job. This field is set by the Cloud Dataflow service when the Job is created, and is immutable for the life of the job.',
            }),
          ),
          jobMetadata: Schema.optionalKey(
            JobMetadataSchema.annotate({
              description:
                'This field is populated by the Dataflow service to support filtering jobs by the metadata values provided here. Populated for ListJobs and all GetJob views SUMMARY and higher.',
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'User-defined labels for this job. The labels map can contain no more than 64 entries. Entries of the labels map are UTF8 strings that comply with the following restrictions: * Keys must conform to regexp: \\p{Ll}\\p{Lo}{0,62} * Values must conform to regexp: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} * Both keys and values are additionally constrained to be <= 128 bytes in size.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user-specified Cloud Dataflow job name. Only one Job with a given name can exist in a project within one region at any given time. Jobs in different regions can have the same name. If a caller attempts to create a Job with the same name as an already-existing Job, the attempt returns the existing Job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
            }),
          ),
          pipelineDescription: Schema.optionalKey(
            PipelineDescriptionSchema.annotate({
              description:
                'Preliminary field: The format of this data may change at any time. A description of the user pipeline and stages through which it is executed. Created by Cloud Dataflow service. Only retrieved with JOB_VIEW_DESCRIPTION or JOB_VIEW_ALL.',
            }),
          ),
          replacedByJobId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If another job is an update of this job (and thus, this job is in `JOB_STATE_UPDATED`), this field contains the ID of that job.',
            }),
          ),
          requestedState: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                "The job's requested state. `UpdateJob` may be used to switch between the `JOB_STATE_STOPPED` and `JOB_STATE_RUNNING` states, by setting requested_state. `UpdateJob` may also be used to directly set a job's requested state to `JOB_STATE_CANCELLED` or `JOB_STATE_DONE`, irrevocably terminating the job if it has not already reached a terminal state.",
            }),
          ),
          satisfiesPzs: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Reserved for future use. This field is set only in responses from the server; it is ignored if it is set in any requests.',
            }),
          ),
          stageStates: Schema.optionalKey(
            Schema.Array(ExecutionStageStateSchema).annotate({
              description:
                'This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
            }),
          ),
          startTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The timestamp when the job was started (transitioned to JOB_STATE_PENDING). Flexible resource scheduling jobs are started with some delay after job creation, so start_time is unset before start and is updated when the job is started by the Cloud Dataflow service. For other jobs, start_time always equals to create_time and is immutable and set by the Cloud Dataflow service.',
            }),
          ),
          steps: Schema.optionalKey(
            Schema.Array(StepSchema).annotate({
              description:
                'Exactly one of step or steps_location should be specified. The top-level steps that constitute the entire job. Only retrieved with JOB_VIEW_ALL.',
            }),
          ),
          stepsLocation: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The Cloud Storage location where the steps are stored.',
            }),
          ),
          tempFiles: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A set of files the system should be aware of that are used for temporary storage. These temporary files will be removed on job completion. No duplicates are allowed. No file patterns are supported. The supported files are: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
            }),
          ),
          transformNameMapping: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'The map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['JOB_TYPE_UNKNOWN', 'JOB_TYPE_BATCH', 'JOB_TYPE_STREAMING']).annotate({
              description: 'The type of Cloud Dataflow job.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdLocationsLocationJobsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          location: Schema.String,
          jobId: Schema.String,
          view: Schema.optionalKey(
            Schema.Literals([
              'JOB_VIEW_UNKNOWN',
              'JOB_VIEW_SUMMARY',
              'JOB_VIEW_ALL',
              'JOB_VIEW_DESCRIPTION',
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1b3ProjectsProjectIdLocationsLocationJobsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          location: Schema.String,
          jobId: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          clientRequestId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The client's unique identifier of the job, re-used across retried attempts. If this field is set, the service will ensure its uniqueness. The request to create a job will fail if the service has knowledge of a previously submitted job with the same client's ID and job name. The caller may use this field to ensure idempotence of job creation across retried attempts to create a job. By default, the field is empty and, in that case, the service ignores it.",
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The timestamp when the job was initially created. Immutable and set by the Cloud Dataflow service.',
            }),
          ),
          createdFromSnapshotId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "If this is specified, the job's initial state is populated from the given snapshot.",
            }),
          ),
          currentState: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'The current state of the job. Jobs are created in the `JOB_STATE_STOPPED` state unless otherwise specified. A job in the `JOB_STATE_RUNNING` state may asynchronously enter a terminal state. After a job has reached a terminal state, no further state updates may be made. This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
            }),
          ),
          currentStateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The timestamp associated with the current state.',
            }),
          ),
          environment: Schema.optionalKey(
            EnvironmentSchema.annotate({ description: 'The environment for the job.' }),
          ),
          executionInfo: Schema.optionalKey(
            JobExecutionInfoSchema.annotate({ description: 'Deprecated.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique ID of this job. This field is set by the Cloud Dataflow service when the Job is created, and is immutable for the life of the job.',
            }),
          ),
          jobMetadata: Schema.optionalKey(
            JobMetadataSchema.annotate({
              description:
                'This field is populated by the Dataflow service to support filtering jobs by the metadata values provided here. Populated for ListJobs and all GetJob views SUMMARY and higher.',
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'User-defined labels for this job. The labels map can contain no more than 64 entries. Entries of the labels map are UTF8 strings that comply with the following restrictions: * Keys must conform to regexp: \\p{Ll}\\p{Lo}{0,62} * Values must conform to regexp: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} * Both keys and values are additionally constrained to be <= 128 bytes in size.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user-specified Cloud Dataflow job name. Only one Job with a given name can exist in a project within one region at any given time. Jobs in different regions can have the same name. If a caller attempts to create a Job with the same name as an already-existing Job, the attempt returns the existing Job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
            }),
          ),
          pipelineDescription: Schema.optionalKey(
            PipelineDescriptionSchema.annotate({
              description:
                'Preliminary field: The format of this data may change at any time. A description of the user pipeline and stages through which it is executed. Created by Cloud Dataflow service. Only retrieved with JOB_VIEW_DESCRIPTION or JOB_VIEW_ALL.',
            }),
          ),
          replaceJobId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If this job is an update of an existing job, this field is the job ID of the job it replaced. When sending a `CreateJobRequest`, you can update a job by specifying it here. The job named here is stopped, and its intermediate state is transferred to this job.',
            }),
          ),
          replacedByJobId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If another job is an update of this job (and thus, this job is in `JOB_STATE_UPDATED`), this field contains the ID of that job.',
            }),
          ),
          requestedState: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                "The job's requested state. `UpdateJob` may be used to switch between the `JOB_STATE_STOPPED` and `JOB_STATE_RUNNING` states, by setting requested_state. `UpdateJob` may also be used to directly set a job's requested state to `JOB_STATE_CANCELLED` or `JOB_STATE_DONE`, irrevocably terminating the job if it has not already reached a terminal state.",
            }),
          ),
          satisfiesPzs: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Reserved for future use. This field is set only in responses from the server; it is ignored if it is set in any requests.',
            }),
          ),
          stageStates: Schema.optionalKey(
            Schema.Array(ExecutionStageStateSchema).annotate({
              description:
                'This field may be mutated by the Cloud Dataflow service; callers cannot mutate it.',
            }),
          ),
          startTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The timestamp when the job was started (transitioned to JOB_STATE_PENDING). Flexible resource scheduling jobs are started with some delay after job creation, so start_time is unset before start and is updated when the job is started by the Cloud Dataflow service. For other jobs, start_time always equals to create_time and is immutable and set by the Cloud Dataflow service.',
            }),
          ),
          steps: Schema.optionalKey(
            Schema.Array(StepSchema).annotate({
              description:
                'Exactly one of step or steps_location should be specified. The top-level steps that constitute the entire job. Only retrieved with JOB_VIEW_ALL.',
            }),
          ),
          stepsLocation: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The Cloud Storage location where the steps are stored.',
            }),
          ),
          tempFiles: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A set of files the system should be aware of that are used for temporary storage. These temporary files will be removed on job completion. No duplicates are allowed. No file patterns are supported. The supported files are: Google Cloud Storage: storage.googleapis.com/{bucket}/{object} bucket.storage.googleapis.com/{object}',
            }),
          ),
          transformNameMapping: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'The map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['JOB_TYPE_UNKNOWN', 'JOB_TYPE_BATCH', 'JOB_TYPE_STREAMING']).annotate({
              description: 'The type of Cloud Dataflow job.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugGetConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          location: Schema.String,
          jobId: Schema.String,
          componentId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The internal component id for which debug configuration is requested.',
            }),
          ),
          workerId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The worker id, i.e., VM hostname.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDebugConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdLocationsLocationJobsJobIdDebugSendCapture: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          location: Schema.String,
          jobId: Schema.String,
          componentId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The internal component id for which debug information is sent.',
            }),
          ),
          data: Schema.optionalKey(
            Schema.String.annotate({ description: 'The encoded debug information.' }),
          ),
          dataFormat: Schema.optionalKey(
            Schema.Literals(['DATA_FORMAT_UNSPECIFIED', 'RAW', 'JSON', 'ZLIB', 'BROTLI']).annotate({
              description: 'Format for the data field above (id=5).',
            }),
          ),
          workerId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The worker id, i.e., VM hostname.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SendDebugCaptureResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdLocationsLocationJobsJobIdExecutionDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          location: Schema.String,
          jobId: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobExecutionDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          location: Schema.String,
          jobId: Schema.String,
          endTime: Schema.optionalKey(Schema.String),
          minimumImportance: Schema.optionalKey(
            Schema.Literals([
              'JOB_MESSAGE_IMPORTANCE_UNKNOWN',
              'JOB_MESSAGE_DEBUG',
              'JOB_MESSAGE_DETAILED',
              'JOB_MESSAGE_BASIC',
              'JOB_MESSAGE_WARNING',
              'JOB_MESSAGE_ERROR',
            ]),
          ),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          startTime: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListJobMessagesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdLocationsLocationJobsJobIdMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          location: Schema.String,
          jobId: Schema.String,
          startTime: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobMetricsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          location: Schema.String,
          jobId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSnapshotsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdLocationsLocationJobsJobIdStagesStageIdExecutionDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          location: Schema.String,
          jobId: Schema.String,
          stageId: Schema.String,
          endTime: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          startTime: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StageExecutionDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsLease: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          location: Schema.String,
          jobId: Schema.String,
          currentWorkerTime: Schema.optionalKey(
            Schema.String.annotate({ description: 'The current timestamp at the worker.' }),
          ),
          requestedLeaseDuration: Schema.optionalKey(
            Schema.String.annotate({ description: 'The initial lease period.' }),
          ),
          unifiedWorkerRequest: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Unknown.annotate({
                description: 'Properties of the object. Contains field @type with type URL.',
              }),
            ).annotate({
              description: 'Untranslated bag-of-bytes WorkRequest from UnifiedWorker.',
            }),
          ),
          workItemTypes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Filter for WorkItem type.' }),
          ),
          workerCapabilities: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Worker capabilities. WorkItems might be limited to workers with specific capabilities.',
            }),
          ),
          workerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifies the worker leasing work -- typically the ID of the virtual machine running the worker.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LeaseWorkItemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdLocationsLocationJobsJobIdWorkItemsReportStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          location: Schema.String,
          jobId: Schema.String,
          currentWorkerTime: Schema.optionalKey(
            Schema.String.annotate({ description: 'The current timestamp at the worker.' }),
          ),
          unifiedWorkerRequest: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Unknown.annotate({
                description: 'Properties of the object. Contains field @type with type URL.',
              }),
            ).annotate({
              description:
                'Untranslated bag-of-bytes WorkProgressUpdateRequest from UnifiedWorker.',
            }),
          ),
          workItemStatuses: Schema.optionalKey(
            Schema.Array(WorkItemStatusSchema).annotate({
              description:
                'The order is unimportant, except that the order of the WorkItemServiceState messages in the ReportWorkItemStatusResponse corresponds to the order of WorkItemStatus messages here.',
            }),
          ),
          workerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the worker reporting the WorkItem status. If this does not match the ID of the worker which the Dataflow service believes currently has the lease on the WorkItem, the report will be dropped (with an error response).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportWorkItemStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdLocationsLocationJobsJobIdSnapshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          location: Schema.String,
          jobId: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'User specified description of the snapshot. Maybe empty.',
            }),
          ),
          snapshotSources: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, perform snapshots for sources which support this.',
            }),
          ),
          ttl: Schema.optionalKey(Schema.String.annotate({ description: 'TTL for the snapshot.' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SnapshotSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdLocationsLocationSnapshots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          location: Schema.String,
          jobId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSnapshotsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          location: Schema.String,
          snapshotId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SnapshotSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1b3ProjectsProjectIdLocationsLocationSnapshotsSnapshotId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          location: Schema.String,
          snapshotId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteSnapshotResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdLocationsLocationTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          location: Schema.String,
          environment: Schema.optionalKey(
            RuntimeEnvironmentSchema.annotate({
              description: 'The runtime environment for the job.',
            }),
          ),
          gcsPath: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. A Cloud Storage path to the template from which to create the job. Must be a valid Cloud Storage URL, beginning with `gs://`.',
            }),
          ),
          jobName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. The job name to use for the created job.',
            }),
          ),
          parameters: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'The runtime parameters to pass to the job.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdLocationsLocationTemplatesGet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          location: Schema.String,
          gcsPath: Schema.optionalKey(Schema.String),
          view: Schema.optionalKey(Schema.Literal('METADATA_ONLY')),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTemplateResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdLocationsLocationTemplatesLaunch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          location: Schema.String,
          'dynamicTemplate.gcsPath': Schema.optionalKey(Schema.String),
          'dynamicTemplate.stagingLocation': Schema.optionalKey(Schema.String),
          gcsPath: Schema.optionalKey(Schema.String),
          validateOnly: Schema.optionalKey(Schema.Boolean),
          environment: Schema.optionalKey(
            RuntimeEnvironmentSchema.annotate({
              description: 'The runtime environment for the job.',
            }),
          ),
          jobName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The job name to use for the created job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
            }),
          ),
          parameters: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'The runtime parameters to pass to the job.',
            }),
          ),
          transformNameMapping: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Only applicable when updating a pipeline. Map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
            }),
          ),
          update: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set, replace the existing pipeline with the name specified by jobName with this pipeline, preserving state.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LaunchTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdSnapshots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          jobId: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSnapshotsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1b3ProjectsProjectIdSnapshots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          location: Schema.optionalKey(Schema.String),
          snapshotId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteSnapshotResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdSnapshotsSnapshotId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          snapshotId: Schema.String,
          location: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SnapshotSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          environment: Schema.optionalKey(
            RuntimeEnvironmentSchema.annotate({
              description: 'The runtime environment for the job.',
            }),
          ),
          gcsPath: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. A Cloud Storage path to the template from which to create the job. Must be a valid Cloud Storage URL, beginning with `gs://`.',
            }),
          ),
          jobName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. The job name to use for the created job.',
            }),
          ),
          location: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The [regional endpoint] (https://cloud.google.com/dataflow/docs/concepts/regional-endpoints) to which to direct the request.',
            }),
          ),
          parameters: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'The runtime parameters to pass to the job.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1b3ProjectsProjectIdTemplatesGet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          gcsPath: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          view: Schema.optionalKey(Schema.Literal('METADATA_ONLY')),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTemplateResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1b3ProjectsProjectIdTemplatesLaunch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          'dynamicTemplate.gcsPath': Schema.optionalKey(Schema.String),
          'dynamicTemplate.stagingLocation': Schema.optionalKey(Schema.String),
          gcsPath: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.String),
          validateOnly: Schema.optionalKey(Schema.Boolean),
          environment: Schema.optionalKey(
            RuntimeEnvironmentSchema.annotate({
              description: 'The runtime environment for the job.',
            }),
          ),
          jobName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The job name to use for the created job. The name must match the regular expression `[a-z]([-a-z0-9]{0,1022}[a-z0-9])?`',
            }),
          ),
          parameters: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'The runtime parameters to pass to the job.',
            }),
          ),
          transformNameMapping: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Only applicable when updating a pipeline. Map of transform name prefixes of the job to be replaced to the corresponding name prefixes of the new job.',
            }),
          ),
          update: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set, replace the existing pipeline with the name specified by jobName with this pipeline, preserving state.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LaunchTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
