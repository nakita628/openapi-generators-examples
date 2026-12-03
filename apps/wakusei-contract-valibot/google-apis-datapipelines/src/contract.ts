import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  GoogleCloudDatapipelinesV1ListJobsResponseSchema,
  GoogleCloudDatapipelinesV1ListPipelinesResponseSchema,
  GoogleCloudDatapipelinesV1PipelineSchema,
  GoogleCloudDatapipelinesV1RunPipelineResponseSchema,
  GoogleCloudDatapipelinesV1ScheduleSpecSchema,
  GoogleCloudDatapipelinesV1WorkloadSchema,
  GoogleProtobufEmptySchema,
} from './components'

export const contract = {
  getV1Name: oc
    .route({
      method: 'GET',
      path: '/v1/{name}',
      tags: ['projects'],
      description:
        'Looks up a single pipeline. Returns a "NOT_FOUND" error if no such pipeline exists. Returns a "FORBIDDEN" error if the caller doesn\'t have permission to access it.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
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
    .output(GoogleCloudDatapipelinesV1PipelineSchema),
  deleteV1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1/{name}',
      tags: ['projects'],
      description:
        'Deletes a pipeline. If a scheduler job is attached to the pipeline, it will be deleted.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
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
    .output(GoogleProtobufEmptySchema),
  patchV1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1/{name}',
      tags: ['projects'],
      description:
        "Updates a pipeline. If successful, the updated Pipeline is returned. Returns `NOT_FOUND` if the pipeline doesn't exist. If UpdatePipeline does not return successfully, you can retry the UpdatePipeline request until you receive a successful response.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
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
        scheduleInfo: v.optional(GoogleCloudDatapipelinesV1ScheduleSpecSchema),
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
        workload: v.optional(GoogleCloudDatapipelinesV1WorkloadSchema),
      }),
    )
    .output(GoogleCloudDatapipelinesV1PipelineSchema),
  postV1NameRun: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:run',
      tags: ['projects'],
      description:
        'Creates a job for the specified pipeline directly. You can use this method when the internal scheduler is not configured and you want to trigger the job directly or through an external system. Returns a "NOT_FOUND" error if the pipeline doesn\'t exist. Returns a "FORBIDDEN" error if the user doesn\'t have permission to access the pipeline or run jobs for the pipeline.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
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
    .output(GoogleCloudDatapipelinesV1RunPipelineResponseSchema),
  postV1NameStop: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:stop',
      tags: ['projects'],
      description:
        'Freezes pipeline execution permanently. If there\'s a corresponding scheduler entry, it\'s deleted, and the pipeline state is changed to "ARCHIVED". However, pipeline metadata is retained.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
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
    .output(GoogleCloudDatapipelinesV1PipelineSchema),
  getV1ParentJobs: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/jobs',
      tags: ['projects'],
      description:
        'Lists jobs for a given pipeline. Throws a "FORBIDDEN" error if the caller doesn\'t have permission to access it.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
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
    .output(GoogleCloudDatapipelinesV1ListJobsResponseSchema),
  getV1ParentPipelines: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/pipelines',
      tags: ['projects'],
      description:
        'Lists pipelines. Returns a "FORBIDDEN" error if the caller doesn\'t have permission to access it.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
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
        filter: v.optional(v.string()),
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
    .output(GoogleCloudDatapipelinesV1ListPipelinesResponseSchema),
  postV1ParentPipelines: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/pipelines',
      tags: ['projects'],
      description:
        'Creates a pipeline. For a batch pipeline, you can pass scheduler information. Data Pipelines uses the scheduler information to create an internal scheduler that runs jobs periodically. If the internal scheduler is not configured, you can use RunPipeline to run jobs.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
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
        scheduleInfo: v.optional(GoogleCloudDatapipelinesV1ScheduleSpecSchema),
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
        workload: v.optional(GoogleCloudDatapipelinesV1WorkloadSchema),
      }),
    )
    .output(GoogleCloudDatapipelinesV1PipelineSchema),
}
