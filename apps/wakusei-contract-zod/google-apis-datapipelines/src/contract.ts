import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        name: z.string(),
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
      z.object({
        name: z.string(),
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
      z.object({
        name: z.string(),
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
        createTime: z
          .string()
          .meta({
            description:
              'Output only. Immutable. The timestamp when the pipeline was initially created. Set by the Data Pipelines service.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The display name of the pipeline. It can contain only letters ([A-Za-z]), numbers ([0-9]), hyphens (-), and underscores (_).',
          })
          .exactOptional(),
        jobCount: z
          .int32()
          .meta({ description: 'Output only. Number of jobs.', readOnly: true })
          .exactOptional(),
        lastUpdateTime: z
          .string()
          .meta({
            description:
              'Output only. Immutable. The timestamp when the pipeline was last modified. Set by the Data Pipelines service.',
            readOnly: true,
          })
          .exactOptional(),
        pipelineSources: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Immutable. The sources of the pipeline (for example, Dataplex). The keys and values are set by the corresponding sources during pipeline creation.',
          })
          .exactOptional(),
        scheduleInfo: GoogleCloudDatapipelinesV1ScheduleSpecSchema.exactOptional(),
        schedulerServiceAccountEmail: z
          .string()
          .meta({
            description:
              'Optional. A service account email to be used with the Cloud Scheduler job. If not specified, the default compute engine service account will be used.',
          })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'STATE_RESUMING',
            'STATE_ACTIVE',
            'STATE_STOPPING',
            'STATE_ARCHIVED',
            'STATE_PAUSED',
          ])
          .meta({
            description:
              "Required. The state of the pipeline. When the pipeline is created, the state is set to 'PIPELINE_STATE_ACTIVE' by default. State changes can be requested by setting the state to stopping, paused, or resuming. State cannot be changed through UpdatePipeline requests.",
          })
          .exactOptional(),
        type: z
          .enum(['PIPELINE_TYPE_UNSPECIFIED', 'PIPELINE_TYPE_BATCH', 'PIPELINE_TYPE_STREAMING'])
          .meta({
            description:
              'Required. The type of the pipeline. This field affects the scheduling of the pipeline and the type of metrics to show for the pipeline.',
          })
          .exactOptional(),
        workload: GoogleCloudDatapipelinesV1WorkloadSchema.exactOptional(),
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
      z.object({
        name: z.string(),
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
      z.object({
        name: z.string(),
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
      z.object({
        parent: z.string(),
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
      z.object({
        parent: z.string(),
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
        filter: z.string().exactOptional(),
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
      z.object({
        parent: z.string(),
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
        createTime: z
          .string()
          .meta({
            description:
              'Output only. Immutable. The timestamp when the pipeline was initially created. Set by the Data Pipelines service.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Required. The display name of the pipeline. It can contain only letters ([A-Za-z]), numbers ([0-9]), hyphens (-), and underscores (_).',
          })
          .exactOptional(),
        jobCount: z
          .int32()
          .meta({ description: 'Output only. Number of jobs.', readOnly: true })
          .exactOptional(),
        lastUpdateTime: z
          .string()
          .meta({
            description:
              'Output only. Immutable. The timestamp when the pipeline was last modified. Set by the Data Pipelines service.',
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              "The pipeline name. For example: `projects/PROJECT_ID/locations/LOCATION_ID/pipelines/PIPELINE_ID`. * `PROJECT_ID` can contain letters ([A-Za-z]), numbers ([0-9]), hyphens (-), colons (:), and periods (.). For more information, see [Identifying projects](https://cloud.google.com/resource-manager/docs/creating-managing-projects#identifying_projects). * `LOCATION_ID` is the canonical ID for the pipeline's location. The list of available locations can be obtained by calling `google.cloud.location.Locations.ListLocations`. Note that the Data Pipelines service is not available in all regions. It depends on Cloud Scheduler, an App Engine application, so it's only available in [App Engine regions](https://cloud.google.com/about/locations#region). * `PIPELINE_ID` is the ID of the pipeline. Must be unique for the selected project and location.",
          })
          .exactOptional(),
        pipelineSources: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Immutable. The sources of the pipeline (for example, Dataplex). The keys and values are set by the corresponding sources during pipeline creation.',
          })
          .exactOptional(),
        scheduleInfo: GoogleCloudDatapipelinesV1ScheduleSpecSchema.exactOptional(),
        schedulerServiceAccountEmail: z
          .string()
          .meta({
            description:
              'Optional. A service account email to be used with the Cloud Scheduler job. If not specified, the default compute engine service account will be used.',
          })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'STATE_RESUMING',
            'STATE_ACTIVE',
            'STATE_STOPPING',
            'STATE_ARCHIVED',
            'STATE_PAUSED',
          ])
          .meta({
            description:
              "Required. The state of the pipeline. When the pipeline is created, the state is set to 'PIPELINE_STATE_ACTIVE' by default. State changes can be requested by setting the state to stopping, paused, or resuming. State cannot be changed through UpdatePipeline requests.",
          })
          .exactOptional(),
        type: z
          .enum(['PIPELINE_TYPE_UNSPECIFIED', 'PIPELINE_TYPE_BATCH', 'PIPELINE_TYPE_STREAMING'])
          .meta({
            description:
              'Required. The type of the pipeline. This field affects the scheduling of the pipeline and the type of metrics to show for the pipeline.',
          })
          .exactOptional(),
        workload: GoogleCloudDatapipelinesV1WorkloadSchema.exactOptional(),
      }),
    )
    .output(GoogleCloudDatapipelinesV1PipelineSchema),
}
