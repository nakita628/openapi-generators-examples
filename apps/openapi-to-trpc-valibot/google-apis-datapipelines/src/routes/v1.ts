import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GoogleCloudDatapipelinesV1ListJobsResponseSchema,
  GoogleCloudDatapipelinesV1ListPipelinesResponseSchema,
  GoogleCloudDatapipelinesV1PipelineSchema,
  GoogleCloudDatapipelinesV1RunPipelineResponseSchema,
  GoogleCloudDatapipelinesV1ScheduleSpecSchema,
  GoogleCloudDatapipelinesV1WorkloadSchema,
  GoogleProtobufEmptySchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Name: t.procedure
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
        name: v.string(),
      }),
    )
    .output(GoogleCloudDatapipelinesV1PipelineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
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
        name: v.string(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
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
        name: v.string(),
        updateMask: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Immutable. The timestamp when the pipeline was initially created. Set by the Data Pipelines service.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the pipeline. It can contain only letters ([A-Za-z]), numbers ([0-9]), hyphens (-), and underscores (_).',
            ),
          ),
        ),
        jobCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Output only. Number of jobs.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        lastUpdateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Immutable. The timestamp when the pipeline was last modified. Set by the Data Pipelines service.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        pipelineSources: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Immutable. The sources of the pipeline (for example, Dataplex). The keys and values are set by the corresponding sources during pipeline creation.',
            ),
          ),
        ),
        scheduleInfo: v.optional(
          v.pipe(
            GoogleCloudDatapipelinesV1ScheduleSpecSchema,
            v.description(
              'Internal scheduling information for a pipeline. If this information is provided, periodic jobs will be created per the schedule. If not, users are responsible for creating jobs externally.',
            ),
          ),
        ),
        schedulerServiceAccountEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. A service account email to be used with the Cloud Scheduler job. If not specified, the default compute engine service account will be used.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'STATE_RESUMING',
              'STATE_ACTIVE',
              'STATE_STOPPING',
              'STATE_ARCHIVED',
              'STATE_PAUSED',
            ]),
            v.description(
              "Required. The state of the pipeline. When the pipeline is created, the state is set to 'PIPELINE_STATE_ACTIVE' by default. State changes can be requested by setting the state to stopping, paused, or resuming. State cannot be changed through UpdatePipeline requests.",
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist([
              'PIPELINE_TYPE_UNSPECIFIED',
              'PIPELINE_TYPE_BATCH',
              'PIPELINE_TYPE_STREAMING',
            ]),
            v.description(
              'Required. The type of the pipeline. This field affects the scheduling of the pipeline and the type of metrics to show for the pipeline.',
            ),
          ),
        ),
        workload: v.optional(
          v.pipe(
            GoogleCloudDatapipelinesV1WorkloadSchema,
            v.description('Workload information for creating new jobs.'),
          ),
        ),
      }),
    )
    .output(GoogleCloudDatapipelinesV1PipelineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameRun: t.procedure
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
        name: v.string(),
      }),
    )
    .output(GoogleCloudDatapipelinesV1RunPipelineResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameStop: t.procedure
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
        name: v.string(),
      }),
    )
    .output(GoogleCloudDatapipelinesV1PipelineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentJobs: t.procedure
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
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudDatapipelinesV1ListJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentPipelines: t.procedure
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
        parent: v.string(),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudDatapipelinesV1ListPipelinesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentPipelines: t.procedure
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
        parent: v.string(),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Immutable. The timestamp when the pipeline was initially created. Set by the Data Pipelines service.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The display name of the pipeline. It can contain only letters ([A-Za-z]), numbers ([0-9]), hyphens (-), and underscores (_).',
            ),
          ),
        ),
        jobCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Output only. Number of jobs.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        lastUpdateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Immutable. The timestamp when the pipeline was last modified. Set by the Data Pipelines service.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The pipeline name. For example: `projects/PROJECT_ID/locations/LOCATION_ID/pipelines/PIPELINE_ID`. * `PROJECT_ID` can contain letters ([A-Za-z]), numbers ([0-9]), hyphens (-), colons (:), and periods (.). For more information, see [Identifying projects](https://cloud.google.com/resource-manager/docs/creating-managing-projects#identifying_projects). * `LOCATION_ID` is the canonical ID for the pipeline's location. The list of available locations can be obtained by calling `google.cloud.location.Locations.ListLocations`. Note that the Data Pipelines service is not available in all regions. It depends on Cloud Scheduler, an App Engine application, so it's only available in [App Engine regions](https://cloud.google.com/about/locations#region). * `PIPELINE_ID` is the ID of the pipeline. Must be unique for the selected project and location.",
            ),
          ),
        ),
        pipelineSources: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Immutable. The sources of the pipeline (for example, Dataplex). The keys and values are set by the corresponding sources during pipeline creation.',
            ),
          ),
        ),
        scheduleInfo: v.optional(
          v.pipe(
            GoogleCloudDatapipelinesV1ScheduleSpecSchema,
            v.description(
              'Internal scheduling information for a pipeline. If this information is provided, periodic jobs will be created per the schedule. If not, users are responsible for creating jobs externally.',
            ),
          ),
        ),
        schedulerServiceAccountEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. A service account email to be used with the Cloud Scheduler job. If not specified, the default compute engine service account will be used.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'STATE_RESUMING',
              'STATE_ACTIVE',
              'STATE_STOPPING',
              'STATE_ARCHIVED',
              'STATE_PAUSED',
            ]),
            v.description(
              "Required. The state of the pipeline. When the pipeline is created, the state is set to 'PIPELINE_STATE_ACTIVE' by default. State changes can be requested by setting the state to stopping, paused, or resuming. State cannot be changed through UpdatePipeline requests.",
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist([
              'PIPELINE_TYPE_UNSPECIFIED',
              'PIPELINE_TYPE_BATCH',
              'PIPELINE_TYPE_STREAMING',
            ]),
            v.description(
              'Required. The type of the pipeline. This field affects the scheduling of the pipeline and the type of metrics to show for the pipeline.',
            ),
          ),
        ),
        workload: v.optional(
          v.pipe(
            GoogleCloudDatapipelinesV1WorkloadSchema,
            v.description('Workload information for creating new jobs.'),
          ),
        ),
      }),
    )
    .output(GoogleCloudDatapipelinesV1PipelineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
