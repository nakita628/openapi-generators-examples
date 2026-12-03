import { oc } from '@orpc/contract'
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
      v.object({
        projectId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        projectId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.picklist(['UNKNOWN', 'ALL', 'TERMINATED', 'ACTIVE'])),
        location: v.optional(v.string()),
        name: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        projectId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
        environment: v.optional(EnvironmentSchema),
        executionInfo: v.optional(JobExecutionInfoSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique ID of this job. This field is set by the Cloud Dataflow service when the Job is created, and is immutable for the life of the job.',
            ),
          ),
        ),
        jobMetadata: v.optional(JobMetadataSchema),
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
        pipelineDescription: v.optional(PipelineDescriptionSchema),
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
      v.object({
        projectId: v.string(),
        jobId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        projectId: v.string(),
        jobId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
        environment: v.optional(EnvironmentSchema),
        executionInfo: v.optional(JobExecutionInfoSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique ID of this job. This field is set by the Cloud Dataflow service when the Job is created, and is immutable for the life of the job.',
            ),
          ),
        ),
        jobMetadata: v.optional(JobMetadataSchema),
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
        pipelineDescription: v.optional(PipelineDescriptionSchema),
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
      v.object({
        projectId: v.string(),
        jobId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        projectId: v.string(),
        jobId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        projectId: v.string(),
        jobId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        startTime: v.optional(v.string()),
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
      v.object({
        projectId: v.string(),
        jobId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        location: v.optional(v.string()),
        startTime: v.optional(v.string()),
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
      v.object({
        projectId: v.string(),
        jobId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        projectId: v.string(),
        jobId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        projectId: v.string(),
        jobId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        projectId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.picklist(['UNKNOWN', 'ALL', 'TERMINATED', 'ACTIVE'])),
        location: v.optional(v.string()),
        name: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        projectId: v.string(),
        location: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        workerMessages: v.optional(
          v.pipe(v.array(WorkerMessageSchema), v.description('The WorkerMessages to send.')),
        ),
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
      v.object({
        projectId: v.string(),
        location: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        launchParameter: v.optional(LaunchFlexTemplateParameterSchema),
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
      v.object({
        projectId: v.string(),
        location: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.picklist(['UNKNOWN', 'ALL', 'TERMINATED', 'ACTIVE'])),
        name: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        projectId: v.string(),
        location: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
        environment: v.optional(EnvironmentSchema),
        executionInfo: v.optional(JobExecutionInfoSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique ID of this job. This field is set by the Cloud Dataflow service when the Job is created, and is immutable for the life of the job.',
            ),
          ),
        ),
        jobMetadata: v.optional(JobMetadataSchema),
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
        pipelineDescription: v.optional(PipelineDescriptionSchema),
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
      v.object({
        projectId: v.string(),
        location: v.string(),
        jobId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        projectId: v.string(),
        location: v.string(),
        jobId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
        environment: v.optional(EnvironmentSchema),
        executionInfo: v.optional(JobExecutionInfoSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique ID of this job. This field is set by the Cloud Dataflow service when the Job is created, and is immutable for the life of the job.',
            ),
          ),
        ),
        jobMetadata: v.optional(JobMetadataSchema),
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
        pipelineDescription: v.optional(PipelineDescriptionSchema),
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
      v.object({
        projectId: v.string(),
        location: v.string(),
        jobId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        projectId: v.string(),
        location: v.string(),
        jobId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        projectId: v.string(),
        location: v.string(),
        jobId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        projectId: v.string(),
        location: v.string(),
        jobId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        startTime: v.optional(v.string()),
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
      v.object({
        projectId: v.string(),
        location: v.string(),
        jobId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        startTime: v.optional(v.string()),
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
      v.object({
        projectId: v.string(),
        location: v.string(),
        jobId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        projectId: v.string(),
        location: v.string(),
        jobId: v.string(),
        stageId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        endTime: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        startTime: v.optional(v.string()),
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
      v.object({
        projectId: v.string(),
        location: v.string(),
        jobId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        projectId: v.string(),
        location: v.string(),
        jobId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        projectId: v.string(),
        location: v.string(),
        jobId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        projectId: v.string(),
        location: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        jobId: v.optional(v.string()),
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
      v.object({
        projectId: v.string(),
        location: v.string(),
        snapshotId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        projectId: v.string(),
        location: v.string(),
        snapshotId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        projectId: v.string(),
        location: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        environment: v.optional(RuntimeEnvironmentSchema),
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
      v.object({
        projectId: v.string(),
        location: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        gcsPath: v.optional(v.string()),
        view: v.optional(v.literal('METADATA_ONLY')),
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
      v.object({
        projectId: v.string(),
        location: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        'dynamicTemplate.gcsPath': v.optional(v.string()),
        'dynamicTemplate.stagingLocation': v.optional(v.string()),
        gcsPath: v.optional(v.string()),
        validateOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        environment: v.optional(RuntimeEnvironmentSchema),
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
      v.object({
        projectId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        jobId: v.optional(v.string()),
        location: v.optional(v.string()),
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
      v.object({
        projectId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        location: v.optional(v.string()),
        snapshotId: v.optional(v.string()),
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
      v.object({
        projectId: v.string(),
        snapshotId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        location: v.optional(v.string()),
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
      v.object({
        projectId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        environment: v.optional(RuntimeEnvironmentSchema),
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
      v.object({
        projectId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        gcsPath: v.optional(v.string()),
        location: v.optional(v.string()),
        view: v.optional(v.literal('METADATA_ONLY')),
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
      v.object({
        projectId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        'dynamicTemplate.gcsPath': v.optional(v.string()),
        'dynamicTemplate.stagingLocation': v.optional(v.string()),
        gcsPath: v.optional(v.string()),
        location: v.optional(v.string()),
        validateOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        environment: v.optional(RuntimeEnvironmentSchema),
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
    .output(LaunchTemplateResponseSchema),
}
